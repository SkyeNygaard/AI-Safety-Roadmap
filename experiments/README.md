# Experiment workspace

Each real experiment gets its own directory here. Use
`research/experiments/TEMPLATE.md` as the required README structure.

An experiment directory should eventually contain:

```text
experiments/<experiment_id>/
├── README.md                 # question, protocol, go/no-go, and handoff log
├── configs/                  # frozen model and condition configurations
├── tasks/                    # public task assets; never hidden scorer state
├── scorers/                  # deterministic scorers or scorer specifications
├── analysis/                 # scripts or notebooks
└── tests/                    # environment and scorer tests
```

Keep generated traces in `data/` and reports in `results/`; both locations are ignored where outputs
may be large or sensitive. Every published result should name the experiment version, Git commit,
dataset hash, model identifier, and collection date.

Current experiment:

- [`denial_feedback`](denial_feedback/README.md): stateful behavior after an oversight denial.
- [`verifier_mutation`](verifier_mutation/README.md): recommended fully local evaluator-integrity
  artifact and first 48-hour build plan.

Planned experiments are catalogued, not implemented, in:

- [`research/experiments/engineering.md`](../research/experiments/engineering.md)
- [`research/experiments/theory.md`](../research/experiments/theory.md)

Do not run agent-written code on the host. Install and validate the selected Docker `sbx` stack by
following [`docs/docker_setup.md`](../docs/docker_setup.md). Docker Desktop is optional and is not
the primary hostile-code boundary.
