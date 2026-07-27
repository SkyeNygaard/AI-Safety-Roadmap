# No-assistant Python practice

The purpose is not to reject AI tools. It is to retain the ability to understand, debug, and
implement research code when an assessment or failure mode removes them.

## Weekly loop

Four 30–45 minute sessions:

1. Reimplement JSONL loading and validation without opening `src/safety_lab/schema.py`.
2. Implement ROC AUC and a confusion matrix from lists, then test edge cases.
3. Parse a small experiment table and produce a grouped summary and plot.
4. Debug a deliberately broken CLI or test fixture while narrating hypotheses.

One 90-minute session:

- start in an empty directory or notebook;
- no model, autocomplete, or copied snippets;
- load a dataset, validate it, compute a metric, make one plot, and write two tests;
- stop at 90 minutes and write what blocked you.

Then compare against the repository, correct the implementation, and repeat the weakest component
from memory 48 hours later.

## Six-week progression

- Week 1: Python data structures, files, exceptions, tests.
- Week 2: NumPy/Pandas indexing and vectorized analysis.
- Week 3: experiment configuration, reproducible randomness, CLI design.
- Week 4: statistical metrics, bootstrap by task, plotting.
- Week 5: minimal model/eval integration in a notebook.
- Week 6: two timed end-to-end mock research tasks.

Track date, time limit, completion, bugs, and what help was needed in a private log. The useful signal
is shrinking dependence and stronger debugging, not a streak.

