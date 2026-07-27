# MATS preparation strategy

Checked 2026-07-27.

## Current status

Autumn 2026 applications are closed. Offers are expected in late July or early August, and the
program runs September 28–December 4. The next cohort's application dates have not been posted.

[MATS application status](https://www.matsprogram.org/apply) ·
[Autumn 2026 program](https://www.matsprogram.org/program/autumn-2026)

Do not invent a deadline. Subscribe for official updates and treat current streams as evidence of
research taste, not a promise that the same mentors will participate next time.

## Best track

The strongest fit is **Empirical**. MATS defines this as hands-on ML engineering for control,
monitoring, scalable oversight, evaluations, red-teaming, robustness, interpretability, and model
organisms. Stage 2 includes one or two research-taste and technical-implementation assessments.

[Empirical track](https://www.matsprogram.org/tracks/empirical)

## Most relevant current streams

These may change next cohort:

1. **OpenAI Safety:** autonomous coding-agent oversight, prompt injection, automated monitors,
   safety-eval/grader infrastructure, and productionizing safety research with agent workflows.
2. **Anthropic:** control, monitoring, scalable oversight, model organisms, reward hacking,
   adversarial robustness, and security; the stream values people who run many experiments quickly.
3. **Google DeepMind:** stress-testing monitors, honeypots, decision-sabotage environments,
   scheming-risk evaluations, and independent eval/scaffold engineering.
4. **Apollo Science of Scheming:** oversight gaming and alignment faking; it explicitly asks for
   Python, AI-safety knowledge, and at least one project where the applicant drove the direction.
5. **Redwood Research:** fast empirical iteration on high-stakes and diffuse control.

[OpenAI stream](https://www.matsprogram.org/stream/openai) ·
[Anthropic stream](https://www.matsprogram.org/stream/anthropic) ·
[Google DeepMind stream](https://www.matsprogram.org/stream/lindner) ·
[Apollo stream](https://www.matsprogram.org/stream/apollo) ·
[Redwood stream](https://www.matsprogram.org/stream/redwood)

The denial-feedback project creates concrete overlap with the first three without pretending to have
deep mechanistic-interpretability experience.

## Best portfolio choices from this repository

For an Empirical application, the strongest sequence is:

1. ship E13 verifier mutation coverage as a small, tested tool;
2. produce one held-out empirical result from E17 monitoring cascades or E1 denial feedback;
3. include a concrete frontier-model extension that requires a mentor's API, task, or deployment
   access.

This demonstrates evaluation engineering, statistical discipline, and ability to finish without
making the application a list of ambitions. E15 is especially aligned with the July 2026 multi-agent
funding signal, but it should not displace a simpler finished artifact unless a natural multi-agent
testbed is available.

For a Theory application, T1 WhestBench-style mechanistic estimation and T2 correlation-aware safety
cases have the clearest objective outputs. A leaderboard entry or simulator is evidence of work; a
survey of theories is not.

## What the artifact must demonstrate

- A threat model connected to frontier-agent deployment.
- A research decision the applicant personally drove.
- Fast but careful experiment design.
- Python and evaluation engineering.
- Frozen tasks, full failure accounting, and reproducible analysis.
- Safety/usefulness tradeoffs, not a refusal-only metric.
- A go/no-go gate and willingness to publish a null.
- Clear writing about what the study does **not** establish.
- Independent checking of AI-assisted code and analysis.

One completed 10–30 task study is more valuable than five half-built safety tools.

## Technical assessment preparation

MATS explicitly values strong Python both with and without AI coding tools. AI-assisted productivity
is useful, but the applicant must understand and verify the output.

For six weeks:

- four days per week: 30–45 minutes of unaided Python implementation;
- one timed, 90-minute notebook or repository task per week with no autocomplete or model;
- one session per week reading and explaining this project's generated code;
- one AI-assisted research sprint per week focused on experiment throughput;
- record mistakes and reimplement the weak area from memory two days later.

Use `practice/README.md`. Do not substitute generic LeetCode grinding for data loading, experiment
logic, debugging, metrics, plots, and clean research code.

## References and visible evidence

The current MATS stage-one application asks for two references and says they are contacted later in
the process. Strong references should have directly observed technical work or research judgment.
Ask permission early and give them factual context, but do not script their answers.

The project should make it easy for a reference to say:

- what question the applicant chose;
- which hard tradeoff they resolved;
- how they reacted to a failed pilot;
- what they implemented and understood;
- whether they finished and communicated the result.

## Application integrity

The official FAQ says LLMs may not write any part of the application unless a specific assessment
explicitly permits it. Use this repository to generate real experience and evidence. When
applications open, write the application yourself.

[MATS FAQ](https://www.matsprogram.org/faq) ·
[How to get into MATS](https://www.matsprogram.org/faq/getting-into-mats)
