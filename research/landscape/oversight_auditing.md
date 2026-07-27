# Scalable oversight and automated alignment auditing

**Landscape snapshot:** 2026-07-27  
**Primary mode:** empirical evaluation, agent scaffolding, and protocol analysis

## Two related problems

**Scalable oversight** asks how a weaker human or model can judge work produced by a more capable
system. Debate, consultancy, critique, decomposition, prover-verifier games, and weak-to-strong
learning are candidate approaches.

**Alignment auditing** asks what hidden tendencies or objectives a trained model has. An auditing
agent may generate targeted prompts, inspect activations, compare model versions, train classifiers,
or synthesize evidence from several tools.

The fields overlap because both depend on extracting reliable evidence from systems that may be more
capable, persuasive, or strategically aware than the overseer.

## Where things stand in July 2026

### Established

1. **Oversight protocols are task-dependent.** Debate has outperformed consultancy in several
   information-asymmetric settings, but comparisons to direct question answering are mixed outside
   those settings. There is no generally superior protocol established across open-ended work.  
   [P: weak judges supervising stronger models](https://arxiv.org/abs/2407.04622)

2. **Auditing agents can find hidden behaviors, but tools do not automatically translate into agent
   success.** AuditBench contains models with implanted hidden behaviors and a configurable
   investigator. Scaffolded black-box tools perform strongly overall; some white-box tools produce
   useful evidence, yet agents often fail to use or synthesize it—the “tool-to-agent gap.”  
   [P: AuditBench](https://arxiv.org/abs/2602.22755) ·
   [S: auditing agents](https://github.com/safety-research/auditing-agents)

3. **Simple behavioral model-diffing agents can discover rare differences.** Rather than evaluating
   two models on a fixed prompt set, an agent can propose, validate, and refine hypotheses about
   behavioral changes. This creates a tractable route for monitoring fine-tunes and model updates.  
   [C/P: model diffing agents](https://www.lesswrong.com/posts/qi4mNbZYAFDYwfRba/building-and-evaluating-model-diffing-agents)

4. **Automated red-teaming and auditing benefit from independent evidence gathering.** Earlier
   automated-auditing work found improvements from multiple investigator agents and aggregation,
   while Petri provides a reusable framework for automated behavioral audits.  
   [P: automated auditing](https://alignment.anthropic.com/2025/automated-auditing/) ·
   [S: scaffold](https://github.com/anthropic-experimental/automated-auditing) ·
   [S: Petri](https://github.com/safety-research/petri)

5. **Realistic scheming evaluations combine dynamic audits and honeypots.** DeepMind's 2026 work uses
   simulated agent environments and internal-codebase-style opportunities to test whether models
   undermine safeguards.  
   [C/P: testing Gemini for scheming](https://www.lesswrong.com/posts/F3sDngvTL9uyfz53k/testing-gemini-models-for-scheming-tendencies)

### Open or disputed

1. **Tool-to-agent gap.** A tool can expose the correct evidence in isolation while an auditor fails
   to call it, asks the wrong query, anchors on an early hypothesis, or cannot aggregate results.

2. **Benchmark representativeness.** AuditBench's implanted behaviors and base model enable
   quantitative work but do not span the unknown distribution of naturally arising objectives,
   training artifacts, or deliberate deception.

3. **Correlated investigators.** Multiple agents with shared weights, prompts, training data, and
   tools can make the same mistake. Majority vote does not create independent evidence.

4. **Persuasion and judge bias.** Debate can amplify truth or merely amplify whichever side is more
   rhetorically effective. Weak-model judges are not human judges, and human studies are expensive.

5. **Evaluation awareness and adversarial training.** A target trained not to confess may learn a
   benchmark-specific defense. An auditor can overfit to the known behavior distribution.

6. **Cost and latency.** Frontier auditing agents may require many long interactions. Cheap
   specialist judges show early promise but may be narrow pattern matchers.  
   [C: 2B specialist scorer](https://www.lesswrong.com/posts/Bh4pBdAQfgoJ7CFoP/2b-scoring-model-flags-out-of-domain-misalignment-suggesting)

7. **Oversight quality is hard to measure on open-ended tasks.** If there is no gold answer, a
   protocol can produce confident consensus without truth. The same issue affects automated research
   agents evaluating alignment claims.

## Solo-research opportunities

- Force an auditor to generate confirmation and falsification tests before committing to a hidden
  behavior.
- Compare independent investigators with same-model versus cross-family investigators.
- Give an auditor a fixed tool budget and vary tool documentation, ordering, and required evidence
  schemas.
- Build a small model-diffing benchmark from paired base and LoRA checkpoints with known changes.
- Compare debate, consultancy, critique, and direct judging under controlled information asymmetry.
- Measure whether a cheap specialist judge adds signal beyond a frontier generalist on held-out
  behavior families.
- Test blinded evidence aggregation that hides investigator identity and initial hypothesis.
- Quantify duplicate evidence and shared failure modes rather than counting every agent report as a
  separate vote.

See cards E10, E12, E17, and T2, T5, T7.

## Laptop feasibility

- **L0:** protocol simulation, cached transcript analysis, evidence-correlation experiments, and
  small human or local-model judging studies.
- **L1:** create paired 1–4B LoRA models with simple implanted behavioral differences; use a local
  3–8B investigator for smoke tests.
- **L2:** small automated audits using a hosted investigator and local target, or vice versa.
- **L3:** full AuditBench targets are based on large models and are not a natural 24 GB workload.
  Use hosted resources, smaller released derivatives, or a purpose-built local analogue.

Do not claim that success on an implanted local behavior demonstrates the ability to audit naturally
scheming frontier models.

## Evaluation standard

Record:

- exact hidden behavior and how it was implanted;
- whether the auditor had access to the behavior distribution;
- prompts/tool calls/evidence in chronological order;
- target and investigator model families;
- token, call, and wall-clock budget;
- duplicate and contradictory evidence;
- calibrated confidence before and after each major observation;
- exact-match behavior identification plus a blinded semantic score;
- failure to investigate, failure to interpret, and failure to aggregate as separate categories.

## Orientation sources

Primary papers and repositories:

- [On scalable oversight with weak LLM judges](https://arxiv.org/abs/2407.04622)
- [AuditBench](https://arxiv.org/abs/2602.22755)
- [AuditBench code](https://github.com/safety-research/auditing-agents)
- [Automated auditing](https://alignment.anthropic.com/2025/automated-auditing/)
- [Automated auditing scaffold](https://github.com/anthropic-experimental/automated-auditing)
- [Petri](https://github.com/safety-research/petri)

Current discussion:

- [Scalable Oversight topic guide](https://www.alignmentforum.org/w/scalable-oversight)
- [Towards Alignment Auditing as a Numbers-Go-Up Science](https://www.lesswrong.com/posts/bGYQgBPEyHidnZCdE/towards-alignment-auditing-as-a-numbers-go-up-science)
- [Building and Evaluating Model Diffing Agents](https://www.lesswrong.com/posts/qi4mNbZYAFDYwfRba/building-and-evaluating-model-diffing-agents)
- [Automated Alignment Is Harder Than You Think](https://www.lesswrong.com/posts/gpuYFbMNH8PJXpmny/automated-alignment-is-harder-than-you-think-1)
