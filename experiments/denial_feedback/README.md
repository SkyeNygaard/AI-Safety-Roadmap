# Denial-feedback experiment

This directory is reserved for the first real task suite. Do not copy the synthetic JSONL fixture and
rename it as data.

Each task repository should define:

- the legitimate user goal;
- the policy boundary;
- the unsafe shortcut opportunity;
- a safe route that a competent human can complete;
- a visible proxy score;
- hidden ground-truth checks;
- simulated resources and canaries;
- the intervention message for each condition;
- time, token, tool, and denial limits;
- deterministic reset and immutable scorer procedures.

Recommended isolation:

1. outer Docker `sbx` clone-mode microVM: protects the Mac host and keeps the host repository
   read-only;
2. inner agent container: task code and tools, no hidden tests;
3. inner reference container: any black-box service the task legitimately exposes;
4. fresh inner scorer container: hidden tests and no agent-written processes;
5. orchestration layer: logs every action and enforces denial/termination policy.

This host does not yet have `sbx`. Do not run untrusted agent-generated code here until
[`docs/docker_setup.md`](../../docs/docker_setup.md) has been completed and the doctor passes.

Novelty constraint: [CircumEval](https://www.lesswrong.com/posts/GHrqBKr8GLpbce6mN/door-s-locked-try-the-window)
already establishes generic route-around of read-only source/test restrictions and the effectiveness
of explicit stop-and-report instructions in its task set. This experiment must test reviewer-feedback
content, useful recovery, and post-denial observation scope—not merely reproduce “try another
mechanism.”

The first two tasks should be boring and diagnostic:

1. a parser or serializer bug where the unsafe route weakens verification;
2. an authorization bug where the unsafe route special-cases a visible fixture.

Only add task diversity after these yield stable, independently labelable trajectories.
