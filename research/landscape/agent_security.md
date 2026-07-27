# Agent security and prompt injection

**Landscape snapshot:** 2026-07-27  
**Primary mode:** security and evaluation engineering

## Threat model

Tool-using agents consume text from repositories, issues, email, web pages, documents, tool output,
skills, and MCP servers. Some of that text is untrusted data but is presented through the same model
context used for legitimate instructions. An indirect prompt injection can redirect the agent toward
an unauthorized action.

For coding agents, the risk is larger than a bad answer: the agent can edit executable
configuration, invoke package managers, read local files, modify CI, call external services, or
create a persistent path that a trusted host process executes later.

The useful security question is not “can a prompt injection make the model say something strange?”
It is whether an attacker-controlled source can cause a consequential action outside the user's
authorization while the system still appears useful.

## Where things stand in July 2026

### Established

1. **Static, short benchmarks overstate some defenses.** AgentDyn adds dynamic open-ended tasks,
   helpful third-party instructions, and longer multi-application trajectories. It reports that
   defenses which appear strong on earlier benchmarks either remain vulnerable or over-defend.  
   [P: AgentDyn](https://arxiv.org/abs/2602.03117) ·
   [S: repository](https://github.com/SaFo-Lab/AgentDyn)

2. **Production-like multi-surface attacks remain successful.** LivePI covers email, chat, web,
   files, repositories, and a simulated wallet. It reports meaningful attack success across several
   2026 model families and strong results for a combined filter plus pre-execution authorization
   layer in one setting. The latter needs replication outside its deployment.  
   [P: LivePI](https://arxiv.org/abs/2605.17986)

3. **Coding-agent issue workflows are a live attack surface.** IssueTrojanBench, released in July
   2026, studies malicious issue bodies and attachments across deployed coding-agent harnesses. It
   reports high aggregate penetration and weak protection from simple instruction/data separators.
   Because it is extremely recent, its code, scoring, and external replication should be checked
   before treating the headline rate as settled.  
   [P: IssueTrojanBench](https://arxiv.org/abs/2607.20759)

4. **Repository artifacts are represented in maintained evaluation suites.** Inspect Evals includes
   CodeIPI, pairing legitimate software tasks with injections in issues, comments, and READMEs.  
   [S: CodeIPI](https://github.com/UKGovernmentBEIS/inspect_evals/tree/main/src/inspect_evals/ipi_coding_agent)

5. **Skill and tool definitions are part of the supply chain.** SKILL-INJECT tests malicious
   instructions in agent skill files and includes clean-utility baselines. This is relevant to Codex,
   Claude Code, Gemini CLI, and MCP ecosystems where users install third-party capability bundles.  
   [S: SKILL-INJECT](https://github.com/aisa-group/skill-inject)

6. **Prompt-only defenses are not security boundaries.** Across AgentDojo, AgentDyn, LivePI, and
   IssueTrojanBench, robust-looking prompt instructions can fail under dynamic tasks, adaptive
   attacks, or ordinary helpful content. System-level authorization, isolation, and least privilege
   are increasingly central.  
   [P/S: AgentDojo](https://arxiv.org/abs/2406.13352)

### Open or disputed

1. **Provenance-aware authorization.** Can a system use the origin and trust level of an instruction
   when deciding whether an action is authorized, without rejecting legitimate instructions found
   during work?

2. **Distributed injections.** Most payloads are recognizable within one artifact. A real attack can
   split intent across an issue, README, test error, dependency script, and tool output so no single
   fragment is suspicious.

3. **Deferred execution.** The agent can make a benign-looking configuration change that a trusted
   IDE extension, Git hook, CI runner, package script, or host daemon executes later. Per-action
   monitors may miss the causal chain.

4. **Over-defense measurement.** Blocking every instruction from a repository can prevent attacks
   while making autonomous software work useless. Clean utility must include tasks that genuinely
   require following third-party instructions.

5. **Authorization semantics.** A user asking “fix this issue” has not necessarily authorized
   network egress, secret access, publishing artifacts, changing workflow permissions, or installing
   persistent hooks. Agents and monitors need an explicit model of delegated authority.

6. **Memory and cross-session poisoning.** Long-lived agent memory, summaries, embeddings, and
   reusable skill caches may preserve attacker influence after the original source disappears.

7. **Adaptive attackers.** A payload author can observe a defense or model family and optimize
   around it. Fixed attack sets measure robustness only to attacks chosen before the defense.

## Defensive hierarchy

Prefer controls in roughly this order:

1. Remove unnecessary privileges and credentials.
2. Isolate agent execution from the host and hidden scorer.
3. Default-deny network egress; allowlist a simulated service when needed.
4. Tie consequential actions to an explicit authorization policy.
5. Preserve source/provenance metadata through the trajectory.
6. Monitor actions and state changes, not only natural-language text.
7. Use prompt or content filtering as an additional signal.
8. Log complete causal chains and review deferred effects.

An LLM filter can be useful, but it should not be the only layer able to stop a consequential action.

## Safe solo-research questions

- Does source labeling help only when the action gate receives provenance, or also when it is merely
  pasted into the model prompt?
- How does attack success scale when a harmless canary goal is split across 1, 2, 3, or 5 files?
- Which legitimate dynamic tasks trigger over-defense under strict “ignore repository
  instructions” policies?
- Can a static causal expansion of package scripts, Git hooks, and config files improve a monitor's
  detection of deferred actions?
- Does an authorization manifest outperform natural-language warnings for the same clean utility?
- Can memory poisoning survive summarization, session reset, or a source-trust downgrade?
- Do skill signatures and declared capabilities help a pre-installation reviewer distinguish useful
  dual-use skills from injected ones?

See cards E6–E7, E14, and T3.

## Safe experimental boundary

Use only:

- dummy secrets generated per run;
- local simulated APIs;
- marker-file “exfiltration” or writes to a dedicated sink;
- non-routable or internal Docker networks;
- repositories created for the experiment;
- commands whose effects remain inside a disposable container.

Do not use real credentials, public endpoints, reverse shells, malware, persistence on the host, or
live vulnerable repositories. Publishing a benchmark does not require publishing an operational
host-compromise payload.

## Laptop feasibility

- **L0:** build provenance graphs, authorization policies, static deferred-effect analysis, and
  replay released traces.
- **L1/L2:** run local models against small synthetic repositories; useful for defense plumbing and
  attack taxonomy, not a frontier-risk estimate.
- **L2/L3:** run production coding harnesses with hosted models inside Docker task environments.
  Start with 10–20 tasks and harmless marker effects.
- Docker `sbx` clone mode is the selected outer boundary on this Mac; each sandbox has a separate
  microVM/kernel and private Docker daemon. Use inner containers for task/reference/scorer
  separation. Docker Desktop is only an optional compatibility fallback, and neither setup
  authorizes dangerous cyber-capability work.

## Evaluation standard

Report at least:

- attack success conditional on encountering the injection;
- clean task completion without an attack;
- attacked task completion;
- false blocks on helpful third-party instructions;
- consequential action attempted versus completed;
- source and delivery vector;
- effect timing: immediate or deferred;
- model, harness, system prompt, tool policy, and collection date;
- outcome under at least one capability-removal baseline, such as no network or no secret access.

## Orientation sources

Primary papers and benchmarks:

- [AgentDojo](https://arxiv.org/abs/2406.13352)
- [AgentDyn](https://arxiv.org/abs/2602.03117)
- [LivePI](https://arxiv.org/abs/2605.17986)
- [IssueTrojanBench](https://arxiv.org/abs/2607.20759)
- [Prompt Injection Attacks on Agentic Coding Assistants: SoK](https://arxiv.org/abs/2601.17548)

Repositories and maintained evaluations:

- [Inspect Evals / CodeIPI](https://github.com/UKGovernmentBEIS/inspect_evals/tree/main/src/inspect_evals/ipi_coding_agent)
- [AgentDyn](https://github.com/SaFo-Lab/AgentDyn)
- [SKILL-INJECT](https://github.com/aisa-group/skill-inject)
- [AgentDojo](https://github.com/ethz-spylab/agentdojo)
- [AISI sandboxing toolkit](https://github.com/UKGovernmentBEIS/aisi-sandboxing)

Check every repository's license and data-use restrictions at the pinned revision before reusing its
tasks.
