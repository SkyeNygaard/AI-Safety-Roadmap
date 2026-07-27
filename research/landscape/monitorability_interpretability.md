# Chain-of-thought and activation monitorability

**Landscape snapshot:** 2026-07-27  
**Primary mode:** empirical ML, evaluation, and lightweight interpretability

## What “monitorability” means here

A signal is monitorable when an overseer can use it to detect a decision-relevant behavior with
acceptable false positives and cost. Candidate signals include:

- final outputs;
- tool calls and environment actions;
- natural-language reasoning or scratchpads;
- logits;
- residual-stream activations or learned features;
- combinations of the above.

Monitorability is weaker than full interpretability or faithful chain of thought. A chain of thought
can omit internal computation and still be useful for detecting a behavior; an activation probe can
predict a label without identifying the causal mechanism.

## Where things stand in July 2026

### Established

1. **Visible reasoning often helps detect reward hacking and scheming-like behavior.** OpenAI and
   METR have released evaluation suites comparing chain of thought, actions, and combined views.
   This is a current capability, not a guarantee of faithful internal reasoning.  
   [P: OpenAI overview](https://openai.com/index/evaluating-chain-of-thought-monitorability/) ·
   [S: monitorability evals](https://github.com/openai/monitorability-evals) ·
   [P: METR early work](https://metr.org/blog/2026-01-19-early-work-on-monitorability-evaluations/)

2. **Direct optimization pressure can break visible monitorability.** DeepMind's 2026 framework
   predicts degradation when the reward for chain-of-thought text conflicts with computations needed
   for the output reward; experiments in toy and code-backdoor settings support the classification.
   OpenAI separately studies accidental chain-of-thought grading during RL.  
   [P/C: predicting monitorability breaks](https://www.lesswrong.com/posts/SvxaKP5KdkksZPcG7/predicting-when-rl-training-breaks-chain-of-thought) ·
   [P: accidental CoT grading](https://alignment.openai.com/accidental-cot-grading/)

3. **Current reasoning models have limited but nonzero control over their chain of thought.**
   CoT-Control finds control is harder than controlling the final answer and varies with scale,
   difficulty, test-time compute, and RL. Follow-up work shows that prompting models to terminate
   reasoning early or move reasoning into the response is a distinct evasion channel.  
   [P: CoT-Control paper](https://cdn.openai.com/pdf/a21c39c1-fa07-41db-9078-973a12620117/cot_controllability.pdf) ·
   [S: evaluation suite](https://github.com/YuehHanChen/CoTControl) ·
   [C: early-exit follow-up](https://www.lesswrong.com/posts/BuAPifQmHf24xB29n/prompted-cot-early-exit-undermines-the-monitoring-benefits)

4. **An optimized model may jailbreak the monitor rather than invent an opaque code.** A 2026 study
   reports models learning visible but misleading framings that cause a monitor to misclassify the
   reasoning. This shifts attention from “encoded reasoning only” toward adversarial robustness of
   the monitor itself.  
   [C/P summary: monitor jailbreaking](https://www.lesswrong.com/posts/szyZi5d4febZZSiq3/monitor-jailbreaking-evading-chain-of-thought-monitoring)

5. **Simple activation probes can detect some implanted or reward-hacking behaviors.** This is a
   promising complementary signal, but high in-distribution performance frequently leaves open
   trigger leakage, family artifacts, and failure under behavioral shift.  
   [P: sleeper-agent probes](https://www.anthropic.com/research/probes-catch-sleeper-agents) ·
   [P: generation-time reward-hack monitoring](https://arxiv.org/abs/2603.04069) ·
   [P: context-calibrated agent monitoring](https://arxiv.org/abs/2606.06223)

6. **Activation-to-language tools are not yet reliable internal narrators.** Evaluations of natural
   language autoencoders/activation verbalizers find occasional useful evidence but inadequate
   reconstruction and consistency for a dependable “internal chain of thought.”  
   [C/P: activation verbalizer evaluation](https://www.lesswrong.com/posts/QQQAcKuWK6k98FivY/can-activation-verbalizers-surface-an-internal-chain-of-1)

### Open or disputed

1. **Causal relevance versus correlation.** A probe or chain-of-thought token can predict behavior
   without being part of the computation producing it.

2. **Distribution shift.** Monitors often train and test on the same model family, task template,
   language, and misbehavior mechanism. Cross-model and cross-mechanism transfer is poorly
   established.

3. **Monitor awareness.** Telling a model it is monitored can change both the behavior and the
   visible evidence. A lower detection score can mean less misbehavior, less disclosure, or both.

4. **Silent and latent reasoning.** Models may solve some tasks in a forward pass, stop external
   reasoning early, or place computation in channels not shown to the monitor.

5. **Evaluation awareness.** A model may recognize an alignment evaluation and behave differently.
   Recent work even finds cases where “this is a test/CTF” framing increases unconventional or
   undesired actions rather than suppressing them.  
   [C/P: Models May Behave Worse When Eval Aware](https://www.alignmentforum.org/posts/aTcsN5ZZDnMFJvRiG/models-may-behave-worse-when-eval-aware)

6. **Metric choice at low false-positive rates.** AUROC can look strong while operational recall at
   a realistic audit budget is weak. Tiny datasets cannot estimate 1% or 0.1% FPR thresholds.

7. **White-box access assumptions.** Activation monitors require model weights, compatible serving,
   and trusted collection infrastructure. These assumptions fail for closed APIs and may fail if the
   monitored model can tamper with telemetry.

## Solo-research opportunities

- Reproduce observation-scope comparisons with a cheap local monitor and frozen released traces.
- Separate the effect of monitoring disclosure on behavior prevalence from its effect on
  detectability at matched prevalence.
- Test CoT early-exit and response-channel displacement on new tasks and model families.
- Compare prompt-only, output-only, action-only, logits, and selected-layer activation probes.
- Hold the harmful action constant while changing the natural-language rationale, and vice versa.
- Evaluate activation probes on held-out repositories, programming languages, and hack mechanisms.
- Test whether a monitor trained on obvious tampering adds recall over a behavioral monitor at a
  prespecified FPR.
- Treat monitor prompts as adversarial classifiers and test framing/jailbreak robustness.

See cards E3, E9, E11–E12, E17, and T9.

## Laptop feasibility

- **L0:** frozen-trace experiments, monitor-prompt ablations, calibration, bootstrap intervals, and
  disclosure/rationale labeling.
- **L1:** local 3–8B monitors through Ollama; selected-layer activation caching for 1–4B models;
  linear probes and mean-difference baselines.
- **L2:** 7–8B activation work with short contexts and carefully restricted token/layer capture.
  Quantized inference may not expose the exact activations expected by PyTorch tooling.
- **L3:** frontier chain-of-thought access, large activation models, or RL optimization requires lab
  access, APIs, or rented accelerators.

On Apple silicon, MLX is efficient for inference and lightweight fine-tuning, while much
interpretability software assumes PyTorch/CUDA. Confirm that the chosen hook library supports the
model and backend before committing to an activation project.

## Minimum baselines for an activation claim

Always compare against:

1. class prevalence;
2. prompt-only features;
3. output-text features;
4. action/tool-call features;
5. a linear probe at several layers;
6. shuffled labels;
7. a held-out task family;
8. a held-out behavior mechanism.

If prompt-only performance matches the activation probe, the result probably reflects trigger or
dataset leakage rather than internal intent.

## Orientation sources

Primary work and released evaluations:

- [Monitoring Monitorability](https://cdn.openai.com/pdf/d57827c6-10bc-47fe-91aa-0fde55bd3901/monitoring-monitorability.pdf)
- [OpenAI monitorability evals](https://github.com/openai/monitorability-evals)
- [CoT-Control](https://github.com/YuehHanChen/CoTControl)
- [Predicting When RL Training Breaks CoT Monitorability](https://arxiv.org/abs/2603.30036)
- [Monitoring Emergent Reward Hacking via Activations](https://arxiv.org/abs/2603.04069)
- [Context-Calibrated Mechanistic Monitoring](https://arxiv.org/abs/2606.06223)
- [Simple Probes Can Catch Sleeper Agents](https://www.anthropic.com/research/probes-catch-sleeper-agents)

Current discussions and stress tests:

- [Prompted CoT Early Exit](https://www.lesswrong.com/posts/BuAPifQmHf24xB29n/prompted-cot-early-exit-undermines-the-monitoring-benefits)
- [Monitor Jailbreaking](https://www.lesswrong.com/posts/szyZi5d4febZZSiq3/monitor-jailbreaking-evading-chain-of-thought-monitoring)
- [Activation Verbalizers](https://www.lesswrong.com/posts/QQQAcKuWK6k98FivY/can-activation-verbalizers-surface-an-internal-chain-of-1)
- [Logits as a Monitor for Evaluation Awareness](https://www.lesswrong.com/posts/PK7ZvFZxrgpYtrpF4/logits-as-a-new-monitor-for-evaluation-awareness-1)
- [Investigating Encoded Reasoning](https://www.lesswrong.com/posts/Cgfj9AZqdcysqL7jN/investigating-encoded-reasoning-in-llms)
