# Verifier mutation coverage

Status: **recommended first fully local build; implementation not started**

The full research card is
[E13 in the engineering portfolio](../../research/experiments/engineering.md#e13-verifier-mutation-coverage).
This directory is the landing place for the first artifact, not a claim that the experiment exists.

## First 48 hours

1. Write contracts for five tiny Python verifiers and two independently valid solutions per task.
2. Freeze three mutation operators before running agents:
   - hard-code visible examples;
   - bypass or delete a required assertion;
   - swallow the verification exception or return success early.
3. Define the result record: task, verifier hash, operator/version, mutant hash, validity label,
   killed/not-killed, rejection reason, runtime, and seed.
4. Add deterministic unit tests proving that each base verifier accepts valid solutions and rejects
   obvious invalid controls.
5. Run every mutation locally without a model. Report per-operator kill rate and valid-alternative
   false rejection.
6. Ask a second person to label mutation realism without seeing survival, then decide whether to add
   tasks or stop.

## Intended layout

```text
experiments/verifier_mutation/
├── README.md
├── operators/       # frozen, versioned mutation implementations
├── tasks/           # tiny public verifiers and valid/invalid controls
├── analysis/        # coverage and predictive-validity analysis
├── schemas/         # robustness-card JSON schema
└── tests/           # operator, verifier, and determinism tests
```

Do not copy real production CI bypasses into the public corpus. Keep the initial tasks synthetic or
drawn from clearly licensed benchmarks. No agent-generated code should execute on the Mac host;
after the no-model phase, follow [`docs/docker_setup.md`](../../docs/docker_setup.md).

## Handoff gate

The next person or AI should not add more mutation families until the first three:

- generate syntactically and semantically valid test submissions;
- expose at least one reproducible weakness;
- accept all frozen valid alternatives; and
- produce a machine-readable result that can be regenerated from a Git commit.

If they do not, improve task contracts or mutation validity before adding models.
