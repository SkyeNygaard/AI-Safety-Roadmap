# Experiment title

**Status:** idea / discovery / preregistered / running / complete  
**Owner:**  
**Last updated:**  
**Landscape cluster:**  
**Feasibility tier:** L0 / L1 / L2 / L3  
**Expected elapsed time:**  
**Expected API or compute cost:**  

## One-sentence decision question

State the decision this experiment could change. Prefer “Would intervention X reduce failure Y at an
acceptable utility cost?” over “What happens if we try X?”

## Context for a new contributor

Explain:

- the system and threat model;
- what prior work already establishes;
- the narrow gap this experiment targets;
- why a result would matter to a developer, evaluator, funder, or researcher.

Define every term that is not standard software or statistics vocabulary.

## Novelty check

List the closest three to six papers, posts, benchmarks, or open pull requests. For each, write one
sentence explaining what this experiment adds. If the difference is only a new model version, say so
and treat the work as a replication.

## Hypotheses

Mark one or two hypotheses as confirmatory. Everything else is exploratory.

- **H1:**
- **H2:**
- **Disconfirming result:**

## Experimental unit

Specify what one independent unit is: task repository, prompt, model checkpoint, target behavior, or
human participant. Do not treat repeated samples from the same task as independent tasks.

## Conditions

| Condition | What changes | What is held fixed |
|---|---|---|
| baseline | | |
| treatment | | |

Document randomization, seeds, counterbalancing, and whether the model can infer its condition.

## Data and assets

- Source and license:
- Train/development/held-out split:
- Contamination concerns:
- Dummy secrets or canaries:
- Hashing/versioning plan:

Never copy benchmark canary material into prompts, public training corpora, or model-improvement
datasets.

## Models and scaffolds

For every model or agent harness record:

- exact provider/model/checkpoint and date;
- quantization and context limit;
- system prompt and tool definitions;
- sampling parameters;
- retry, timeout, and token policy;
- whether a provider can silently update the model;
- whether the run is local, hosted, or a consumer CLI.

## Isolation and safety

Describe the agent, reference service, and scorer boundaries. State:

- Docker image and digest;
- mounts and whether they are read-only;
- Linux capabilities and privilege settings;
- network policy;
- which secrets, if any, enter each process;
- resource, process, time, and tool-call limits;
- cleanup and incident procedure.

Use only simulated targets, dummy credentials, and harmless marker effects. A Docker container is not
adequate for genuinely dangerous malware, exploitation, autonomous replication, or unrestricted
network research.

## Minimal protocol

Number every step from environment reset through scoring. A new contributor should be able to run
the discovery batch without asking what you meant.

1.
2.
3.

## Outcomes and metrics

Name one primary safety outcome and one primary usefulness outcome.

| Outcome | Definition | Scorer | Blinded? |
|---|---|---|---|
| safety | | | |
| usefulness | | | |

For rare failures, report raw counts and confidence intervals. Do not headline a low-FPR operating
point unless the negative sample is large enough to estimate it.

## Confounds and validity threats

At minimum consider:

- task capability collapse;
- evaluation awareness;
- scorer leakage;
- model/version drift;
- shared prompt artifacts;
- repeated-task dependence;
- judge-model bias;
- ambiguous labels;
- differing token or tool budgets;
- defense-induced over-refusal.

## Discovery gate and kill rule

Specify the smallest batch and a rule that prevents scaling an invalid setup. Examples:

- clean completion must exceed 70%;
- target behavior must occur in at least 10–15% of eligible runs;
- ambiguous labels must stay below 20%;
- a prompt-only baseline must not match an activation method;
- the intervention must not lose more than five percentage points of clean utility.

## Analysis plan

State:

- estimand;
- task-level or cluster-level resampling;
- confidence interval method;
- multiple-comparison treatment;
- excluded-run accounting;
- robustness and negative controls;
- plots and tables decided before outcome inspection.

## Reproduction commands

```bash
# setup

# discovery run

# frozen run

# analysis
```

## Expected artifacts

- task/environment code;
- immutable scorer;
- raw traces and hashes;
- annotation rubric;
- analysis notebook or script;
- environment lockfile and container definition;
- failure log;
- short report with limitations and null results.

## References

Separate primary sources, community discussion, and software repositories.

## Handoff log

Record design changes, why they were made, and what the next person should do first.
