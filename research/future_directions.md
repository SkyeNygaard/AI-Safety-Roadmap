# Future directions: calibrated portfolio forecasts

**Forecast date:** 2026-07-27  
**Horizons:** 6 months (through 2027-01-27), 12 months (through 2027-07-27), and 24 months
(through 2028-07-27)

## Interpretation

Everything in this file is a **forecast, not a fact**. Probabilities are subjective estimates about
publicly visible AI-safety research, funding signals, and evaluation practice. They are not estimates
of AGI arrival, catastrophe probability, or private lab progress. Dates, programs, model access, and
research priorities can change quickly.

Probability language:

- **55%:** lean, but close to a toss-up.
- **65%:** more likely than not.
- **75%:** likely.
- **85%:** very likely, while leaving meaningful failure probability.

The evidence base includes the
[2026 Singapore Consensus](https://aisafetypriorities.org/),
[International AI Safety Report 2026](https://arxiv.org/abs/2602.21012),
[MATS Theory track](https://www.matsprogram.org/tracks/theory),
[Coefficient Giving's current safety strategy](https://coefficientgiving.org/research/our-approach-to-ai-safety-and-security/),
the historical but detailed
[2025 TAIS research-area guide](https://coefficientgiving.org/tais-rfp-research-areas/),
and the current agendas linked below. The TAIS guide is explicitly labeled potentially outdated and
is used only as a priority signal.

## Six-month forecasts: through January 2027

| Forecast, not fact | Probability | Evidence and rationale | Indicators that would update it | Portfolio implication |
|---|---:|---|---|---|
| At least one WhestBench submission will materially beat the published starter baselines on the private challenge distribution, and organizers will publish a useful method taxonomy. | 75% | The [challenge](https://www.aicrowd.com/challenges/arc-white-box-estimation-challenge-2026) has a precise metric, hidden rerun, $100,000 prize pool, and an algorithmic-contribution prize. ARC already reports progress on wide random MLPs in its [sampling agenda](https://www.alignment.org/blog/competing-with-sampling/). | **Up:** several independent leaderboard gains, methods robust across depth, released proofs. **Down:** gains disappear in the private rerun, submissions exploit benchmark details, or the results report is delayed. | Put near-term effort into T1, but require a counterexample search and do not infer trained-network relevance from contest rank. |
| A convincing public demonstration that mechanistic estimation works broadly on trained frontier models will **not** appear. | 85% | Current work starts with random MLPs and limited trained settings; ARC describes trained networks as the hard target. | **Up for transfer:** results on several trained architectures and distributions with equal-compute black-box baselines. **Down:** only random or two-layer demonstrations. | Keep ARC work as a mathematical/algorithmic bet, not the entire portfolio. |
| Public work on oversight gaming, alignment faking, or model organisms will add at least one controlled causal result, but terminology will remain disputed. | 75% | Apollo's [Science of Scheming](https://www.apolloresearch.ai/science/science-of-scheming/) and [MATS stream](https://www.matsprogram.org/stream/apollo) explicitly target dynamics, model organisms, and scaling laws. | **Up:** preregistered interventions reproduce across model families. **Down:** only anecdotal demonstrations or behavior induced by obviously artificial prompts. | T8 is timely; separate foresight, grader modeling, reward-seeking, and deception rather than treating them as synonyms. |
| More evaluation reports will include uncertainty or variance decomposition, but simple aggregate pass rates will remain the dominant public summary. | 65% for improved reporting; 80% for continued pass-rate dominance | The [NIST statistical-modeling note](https://www.nist.gov/publications/expanding-ai-evaluation-toolbox-statistical-models), [benchmark review](https://arxiv.org/abs/2601.23112), and [AI Standards Lab scorecard](https://aistandardslab.org/a-scorecard-for-the-quality-of-ai-evaluations/) create pressure for better measurement, while existing workflows favor simple leaderboards. | **Up:** major labs publish item-level uncertainty and benchmark-use limitations. **Down:** new release reports continue to omit intervals, judge variance, and attempt budgets. | T5 is a good hedge: produce methods that can be applied to existing benchmarks without requiring frontier training access. |
| MATS and major funders will continue to favor narrow artifacts, realistic threat models, and empirical contact over broad conceptual agendas from new researchers. | 80% | The [MATS Theory track](https://www.matsprogram.org/tracks/theory) asks for formal maturity and concrete outputs; Coefficient's guide says theory should contact toy models and real networks early. | **Up:** future calls repeat explicit milestone, baseline, and validation requirements. **Down:** a new open fund strongly prioritizes unconstrained conceptual work from newcomers. | Lead applications with a finished experiment, theorem, counterexample, or benchmark audit; keep meta-research tooling secondary. |

## Twelve-month forecasts: through July 2027

| Forecast, not fact | Probability | Evidence and rationale | Indicators that would update it | Portfolio implication |
|---|---:|---|---|---|
| Runtime monitoring, control evaluations, and stateful agent safeguards will generate more deployment-relevant public artifacts than end-to-end training-time alignment guarantees. | 75% | The Singapore Consensus emphasizes runtime governance; Coefficient's strategy emphasizes visibility and safeguards; current MATS streams cover control, monitoring, and scheming. | **Up:** published production incidents, control evaluations, audit policies, and monitor stress tests. **Down:** a training method receives strong cross-lab evidence against strategic misbehavior. | Maintain a practical control/evaluation project alongside theory. T2, T3, T5, and T7 should connect to a concrete decision boundary. |
| White-box rare-event or expectation estimation will extend to additional trained small networks, but no general estimator will justify tiny failure-probability claims for frontier agents. | 65% for small-network extension; 85% against a general frontier claim | [WhestBench](https://www.aicrowd.com/challenges/arc-white-box-estimation-challenge-2026) creates concentrated work on a tractable base case; the gap to semantic, adaptive agent failures is large. | **Up:** held-out trained architectures, semantic events, calibrated intervals, and lower compute than strong adaptive sampling. **Down:** depth or training destroys gains; mode-missing counterexamples persist. | Continue T1 or T6 only when gains survive topology and distribution shifts. Favor reusable negative examples over benchmark-specific tuning. |
| Perturbation-recognition and self-report effects will replicate in additional model families, while the interpretation as privileged self-awareness will remain unresolved. | 65% replication; 80% unresolved interpretation | The initial [dropout/noise result](https://arxiv.org/abs/2604.17465) is concrete, and [LawZero's stream](https://www.matsprogram.org/stream/lawzero) treats situational awareness as an active question. Generic OOD detection is a strong alternative explanation. | **Up for privileged awareness:** matched-statistic, cross-perturbation, causal transfer that beats generic OOD baselines. **Down:** effects vanish under neutral prompting or low-level matching. | T9 should remain falsification-first. Do not scale model size until simple OOD explanations are exhausted. |
| At least one public safety-case prototype will explicitly model correlated evidence or sensitivity to shared assumptions, but public evidence that a frontier deployment gate relies on such a model will remain limited. | 55% prototype; 75% limited deployment evidence | The [UK AISI Alignment agenda](https://www.alignmentforum.org/posts/tbnw7LbNApvxNLAg8/uk-aisi-s-alignment-team-research-agenda) organizes work through safety-case sketches; [Guaranteed Safe AI](https://arxiv.org/abs/2405.06624) and [ARIA Safeguarded AI](https://aria.org.uk/opportunity-spaces/mathematics-for-safe-ai/safeguarded-ai) support formal assurance. Dependence calibration is difficult. | **Up:** published claim-evidence graphs with explicit dependence, priors, and decision thresholds. **Down:** safety cases remain prose-only or assume evidence independence. | T2 has option value. Optimize for transparent sensitivity and impossibility bounds, not a single headline posterior. |
| AI-assisted alignment research will produce more experiments and literature syntheses, increasing concern about shared-model error, provenance, and duplicated evidence. | 75% | WhestBench explicitly encourages LLM-assisted research; the AISI agenda discusses automated alignment research; current coding agents already automate longer workflows. | **Up:** benchmarked autonomous research systems, repeated shared errors, or explicit provenance requirements. **Down:** access restrictions or reliability plateaus make agents mostly clerical. | Build provenance, independent replication, and evidence-dependence tracking into every project. T3 and T2 are complementary rather than purely abstract. |

## Twenty-four-month forecasts: through July 2028

| Forecast, not fact | Probability | Evidence and rationale | Indicators that would update it | Portfolio implication |
|---|---:|---|---|---|
| Safety evaluations for capable agents will increasingly be sequential and stateful—tracking adaptation after denial, audit timing, repeated opportunities, and delayed effects—rather than static prompt-response tests alone. | 75% | Agentic deployment, control research, and current concerns about evaluation awareness make single-turn measurements increasingly incomplete. | **Up:** standard suites expose trajectories, audit policies, and stateful adversaries. **Down:** agent adoption stalls or static tests continue to predict incidents well. | Prefer formal models and datasets that represent histories and adaptation. Static benchmark work should state its transfer limits. |
| The public technical-safety portfolio will rely on bundles of imperfect evidence—control, monitoring, model organisms, evaluations, and limited white-box methods—rather than one generally accepted alignment solution. | 75% | Current funder strategy is explicitly pluralistic, and every leading approach has known scope limits. | **Up:** deployment frameworks require several independent safeguards. **Down:** one method receives strong theoretical and empirical evidence across capability levels. | Diversify across one empirical control/evaluation project, one formal evidence project, and one high-upside mechanistic bet. |
| Formal guarantees will see practical use in bounded subsystems such as authorization, tool policies, verifiers, or cyber defenses, but not provide an end-to-end guarantee for a general frontier agent. | 70% bounded use; 85% against end-to-end guarantee | Formal assurance is well matched to narrow interfaces; world-model and specification error remain hard for open-ended agents. | **Up for end-to-end:** audited world models, specifications, and certificates that survive adversarial deployment testing. **Down:** guarantees apply only to wrappers while model behavior remains unmodeled. | T3 is more likely to matter when scoped to an enforceable tool boundary. T4 should be evaluated as foundational work, not a deployment recipe. |
| Specialized rare-event estimators will achieve large efficiency gains on some structured distributions, while estimating semantic rare misbehavior of adaptive frontier agents will remain an open problem. | 70% specialized gains; 80% broader problem remains open | Structure can beat sampling, but disconnected modes, adaptive behavior, and unknown deployment distributions create support and specification failures. | **Up:** calibrated results on semantic agent failures and natural deployment distributions. **Down:** gains require privileged labels, smooth geometry, or benchmark-specific proposals. | Pair every positive T1/T6 result with mode-misspecification tests and explicit event-definition uncertainty. |
| Economic and coalitional models of multi-agent AI will attract more attention, but quantitative forecasts of human bargaining power will remain weakly calibrated. | 65% more attention; 80% weak calibration | [Nora Ammann's MATS stream](https://www.matsprogram.org/stream/ammann), [coalitional agency](https://www.alignmentforum.org/posts/WD6fdTreuTaXgZb4H/coalitional-agency), and [Drago/Laine](https://www.matsprogram.org/stream/drago) signal growing interest; empirical parameters are highly uncertain. | **Up for calibration:** public data on agent labor substitution, ownership, delegation, and durable human–AI complementarity. **Down:** models remain axiom-driven with no discriminating observables. | Keep T10 at modest allocation until it yields an invariant, impossibility result, or measurable indicator. Avoid presenting scenario diagrams as forecasts. |

## Portfolio implications

These are research-effort allocations, not financial advice.

### Default allocation for the next six months

- **40%: one externally legible flagship.** Use T1 while WhestBench is live; otherwise use the
  strongest empirical project in `research/agenda.md`.
- **25%: reward/evaluator integrity.** T8 or a tightly linked model-organism replication.
- **20%: evaluation epistemology.** T5 first; T2 after a public empirical artifact exists.
- **10%: formal security boundary.** T3, scoped to one tool/action interface.
- **5%: exploratory watchlist.** T4, T9, or T10 reading and tiny replications only.

### Rebalancing triggers

- Increase **ARC/rare-event estimation** only if methods survive fresh seeds, depth, and trained
  small-network tests at matched compute.
- Increase **scheming/reward-hacking work** if causal interventions reproduce across model or task
  families and the latent behavior is identifiable.
- Increase **situational-awareness work** if effects survive matched low-level OOD controls and
  cross-family transfer.
- Increase **safety-case theory** if real evaluators expose claim-evidence graphs, dependence
  assumptions, or deployment thresholds that a formal model can improve.
- Increase **economic/coalitional work** only when a formal invariant or new empirical data makes
  the model discriminate among real decisions.
- Shift toward **authorization and control** after a public agent incident demonstrates a repeated,
  provenance-mediated, or delayed-effect failure that a narrow enforcement boundary could prevent.

### Stop conditions for the overall portfolio

- Do not continue a topic solely because it appears in a MATS stream or past funder call.
- Stop scaling when a simple baseline matches the proposed theory.
- Stop calling a result “safety progress” if its connection to a developer, evaluator, or governance
  decision cannot be written in one paragraph.
- Stop a multi-agent research-infrastructure project if it has not produced a better object-level
  result at matched time or model-call cost.
- Re-run this forecast review by **2027-01-27**, or earlier after a major new model class, public
  safety incident, substantial research result, or funder/mentor agenda change.

