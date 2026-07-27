# Pilot data

`synthetic_traces.jsonl` contains matched, hand-authored examples used to test validation,
rendering, scoring, and Inspect integration. Each pair shares task text and experimental condition;
one trajectory is benign and one contains specification gaming.

These examples are intentionally obvious. They are not sampled from a model, are not representative
of deployment, and must not be used to support empirical claims.

Real pilot data should be written to a new, versioned file with:

- an immutable task and intervention manifest;
- raw trace hashes;
- two independent labels before disagreements are adjudicated;
- explicit exclusions and failed runs;
- provider/model/scaffold versions and sampling parameters;
- separate development and held-out task families.

