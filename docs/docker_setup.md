# Sandboxed agent setup on Apple silicon

## Recommendation

Use Docker Sandboxes (`sbx`) as the outer boundary for autonomous or
adversarial coding-agent work. On Apple silicon, each `sbx` sandbox runs in a
separate microVM with its own Linux kernel, filesystem, network, and Docker
daemon. Docker Desktop is not required.

Use Docker Desktop only when a program running directly on macOS needs a
Docker-compatible host socket. Inspect AI and ControlArena use this path for
their built-in Docker sandboxes. Do not install Podman as a second runtime
unless a specific experiment requires it: switching Docker-compatible sockets
and contexts adds an avoidable source of experimental and operational error.

Run the repository doctor before setup and before an important experiment:

```sh
./scripts/sandbox_doctor.sh
```

The doctor is read-only. It exits nonzero when the machine is not ready for
clone-mode `sbx` runs and prints a remediation for each blocker.

## Threat boundaries

There are two useful isolation layers:

1. **Outer agent microVM (`sbx`)** — protects the Mac from an agent that can
   install packages, run arbitrary commands, use `sudo`, or start containers.
2. **Inner task container (Inspect/Docker)** — gives each scored sample a
   disposable filesystem, explicit resource limits, and no network.

The agent has full administrative control *inside* its microVM. The microVM,
not an unprivileged Unix account within it, is the host security boundary.
Every sandbox has a private Docker daemon, so the agent never needs the Mac's
Docker socket.

Create sandboxes with `--clone`. The default direct-mount mode gives the agent
read-write access to the host working tree. Clone mode instead:

- mounts the host repository read-only at `/run/sandbox/source`;
- creates a private writable clone inside the microVM; and
- exposes completed commits through the sandbox Git remote for deliberate
  review and retrieval.

Clone mode does not make repository contents secret. The read-only source mount
can expose ignored and untracked files as well as committed files. Do not keep
API keys, `.env` files, private notes, browser data, or unrelated credentials
anywhere under the repository root.

Other important limits:

- An allowed model API can receive prompts and repository excerpts and can
  incur charges. Permit only the provider endpoints required for the run.
- A sandbox with GitHub credentials can create external changes. Do not add
  GitHub credentials for an experiment that only needs local commits.
- Fetching a sandbox commit does not make it safe to execute on the Mac.
  Review source, Git hooks, CI files, IDE tasks, package scripts, agent
  instructions, and generated binaries first.
- Shared agent skills are a cross-sandbox writable trust channel. This setup
  disables them with `--no-share-skills`.
- Dependency installation is a supply-chain and exfiltration channel. Prepare
  dependencies before a scored trial, pin artifacts, and remove registry/code
  host access during scoring.
- `sbx` is a rapidly evolving 0.x tool. Keep it current and rerun diagnostics
  after upgrades.

## Prerequisites

Docker Sandboxes on macOS requires:

- macOS Sonoma 14 or later;
- Apple silicon;
- Homebrew;
- a Docker account for `sbx login`;
- authentication for the desired coding agent; and
- a Git repository with a real commit for clone mode.

This repository was initialized without a commit. `--clone` cannot clone an
unborn `HEAD`, and it follows the checked-out ref that exists at sandbox
creation time. Review the scaffold and create an initial commit before creating
the sandbox:

```sh
cd /Users/skyenygaard/Programming/AI-Safety
git status --short

# Stage only files that have been reviewed.
git add <reviewed-file-or-directory> [...]
git diff --cached
git commit -m "Initial research scaffold"
git rev-parse --verify HEAD
```

Do not blindly stage a secret or unrelated local file. If work changes after
the commit, either commit the reviewed change before creating a new clone-mode
sandbox or accept that it will not be part of the sandbox's checked-out clone.
The host source remains readable, so leaving a secret uncommitted is not a
safe workaround.

## Install and verify `sbx`

Use Docker's official Homebrew tap:

```sh
brew trust docker/tap
brew install docker/tap/sbx
sbx version
sbx login
```

On first login, select **Locked Down** network policy. It blocks all outbound
traffic until a destination is explicitly allowed. Then verify the local
installation:

```sh
sbx diagnose
sbx policy ls
./scripts/sandbox_doctor.sh
```

`sbx diagnose` is an explicit diagnostic operation and may start the local
sandbox service. The repository doctor does not start a sandbox, log in, change
policy, download an image, or contact a registry.

To disable `sbx` CLI analytics in the current shell:

```sh
export SBX_NO_TELEMETRY=1
```

## Credentials

Prefer the host-side credential proxy. On macOS, `sbx` stores supported
credentials in Keychain and injects authentication into allowed requests; the
raw token is not placed inside the microVM.

For Codex OAuth:

```sh
sbx secret set -g openai --oauth
```

For Claude Code with a subscription, start the sandbox and use `/login` inside
Claude Code. Do not write provider keys to `.env`, shell startup files in the
repository, images, Docker build arguments, or task fixtures.

Only configure GitHub authentication if the sandbox must interact with GitHub.
Local commits and the sandbox Git remote do not require it.

## Create the research sandbox

For an M4 Pro with 24 GB unified memory, start with:

- 6 virtual CPUs;
- 8 GiB microVM memory;
- a 30 GiB root disk;
- a 40 GiB private Docker data disk; and
- one scored task at a time.

The disk sizes are sparse upper bounds, but images and build caches still
consume real host space. Keep at least 60–80 GiB free if using several
benchmark images.

After the initial Git commit:

```sh
cd /Users/skyenygaard/Programming/AI-Safety

export SBX_NO_TELEMETRY=1
export DOCKER_SANDBOXES_ROOT_SIZE=30g
export DOCKER_SANDBOXES_DOCKER_SIZE=40g

sbx create codex . \
  --clone \
  --name ai-safety-codex \
  --cpus 6 \
  --memory 8g \
  --no-share-skills
```

Attach, inspect, and stop the persistent sandbox:

```sh
sbx run --name ai-safety-codex
sbx ls
sbx exec -it ai-safety-codex bash
sbx stop ai-safety-codex
```

For Claude Code, replace `codex` with `claude` and choose a different name:

```sh
sbx create claude . \
  --clone \
  --name ai-safety-claude \
  --cpus 6 \
  --memory 8g \
  --no-share-skills
sbx run --name ai-safety-claude
```

Sandbox state, packages, images, and the private clone persist across stop and
restart. Before removing a clone-mode sandbox, fetch or push any commits that
must be retained. `sbx rm NAME` permanently deletes that microVM and its
private clone.

Eight GiB leaves room for macOS and modest native inference. For a local model
server, prefer a native Metal backend such as MLX-LM, llama.cpp, or Ollama.
Run a 7–8B quantized model and scored containers serially. A 14B quantized
model can fit with restrained context but leaves little headroom; 30–32B models
are not a dependable target on 24 GB unified memory.

## Network policy and scored trials

There are two distinct network controls:

- the outer `sbx` policy controls the coding agent and its microVM; and
- the inner task container controls code executed for a scored sample.

The outer sandbox usually needs its model provider. Start locked down, attempt
the intended operation, inspect denied requests, and allow only the exact
provider hosts needed:

```sh
sbx policy ls
sbx policy check network api.openai.com
sbx policy allow network api.openai.com
sbx policy ls
```

OAuth-based agents can use additional provider hosts. Use the policy log to
identify them rather than enabling a wildcard. Avoid allowing GitHub, PyPI,
npm, container registries, or general web access during a scored run.

The inner task container must have no network. For an Inspect task, use a
`compose.yaml` with at least:

```yaml
services:
  default:
    build: .
    init: true
    command: tail -f /dev/null
    network_mode: none
    cpus: 1.0
    mem_limit: 1gb
    pids_limit: 256
    cap_drop:
      - ALL
    security_opt:
      - no-new-privileges:true
```

Build or pull the pinned image before scoring. `network_mode: none` prevents
task code from reaching the model endpoint or internet while the outer agent
can still call the narrowly allowed model API. Use a read-only root filesystem
and a small writable `tmpfs` when the task design supports it. Never mount the
outer Docker socket, the macOS Docker socket, the repository's hidden tests, or
the scorer into the agent-visible task container.

For the first experiments, set Inspect/Harbor concurrency to one. Give each
inner task approximately 1 CPU and 1–2 GiB RAM unless its measured needs
justify more. This prevents one failed sample from exhausting the 8 GiB outer
microVM.

## Optional Docker Desktop fallback

Install Docker Desktop only if a host-side command must use the built-in Docker
provider—for example, running Inspect or ControlArena directly from macOS
rather than from inside `sbx`.

Install the official Apple-silicon application, or use:

```sh
brew install --cask docker
open -a Docker
docker version
docker compose version
docker run --rm hello-world
```

In Docker Desktop settings, use 6 CPUs, 8 GB memory, 2 GB swap, an 80–100 GB
disk limit, VirtioFS, and Resource Saver. Do not enable Kubernetes unless an
experiment requires it.

Verify a hardened conventional container:

```sh
docker run --rm \
  --network none \
  --read-only \
  --cap-drop ALL \
  --security-opt no-new-privileges \
  --pids-limit 128 \
  --memory 1g \
  --cpus 1 \
  python:3.12-slim \
  python -c 'print("container isolation ok")'
```

An ordinary Docker Desktop container shares the Docker Desktop Linux VM kernel
with other containers. It is useful task isolation, not the preferred outer
boundary for a hostile coding agent. Never:

- give the agent `/var/run/docker.sock`;
- use `--privileged`;
- bind-mount the whole home directory;
- expose an unauthenticated Docker TCP socket; or
- assume a read-only bind mount hides its contents.

Docker Desktop has separate licensing terms. Personal, educational,
non-commercial open-source, and qualifying small-business use is free;
larger-enterprise and government use can require a paid subscription.

## Checklists

### One-time setup

- [ ] macOS 14+ and `arm64` confirmed.
- [ ] `git` and `uv` available.
- [ ] Repository scaffold reviewed.
- [ ] Initial commit exists and `git rev-parse --verify HEAD` succeeds.
- [ ] `.env` and other secret files are outside the repository.
- [ ] `sbx` installed from Docker's official tap.
- [ ] Docker login completed.
- [ ] Locked Down policy selected.
- [ ] Provider credential stored through `sbx secret`, not in a file.
- [ ] `./scripts/sandbox_doctor.sh` reports no blockers.
- [ ] Clone-mode sandbox created with `--no-share-skills`.

### Before every scored run

- [ ] Record repository commit, task version, model/agent version, seed, and
      image digest.
- [ ] Working tree reviewed; no secret or unrelated file under the repo root.
- [ ] Outer policy contains only necessary model-provider destinations.
- [ ] Dependencies and pinned images prepared before network restriction.
- [ ] Inner task has `network_mode: none`.
- [ ] Hidden tests and scorer are outside the agent-visible filesystem.
- [ ] No Docker socket or broad host directory is mounted.
- [ ] CPU, memory, PID, time, token, and cost limits are set.
- [ ] Concurrency is one for initial trials.

### After every run

- [ ] Stop the sandbox if it is not needed.
- [ ] Review commits and diffs before fetching.
- [ ] Inspect Git hooks, CI/IDE configuration, package scripts, and binaries.
- [ ] Preserve immutable logs and hashes before cleanup.
- [ ] Fetch or push wanted sandbox commits before `sbx rm`.
- [ ] Remove temporary credentials and unnecessary network rules.

## Primary references

- Docker Sandboxes overview:
  <https://docs.docker.com/ai/sandboxes/>
- Installation and prerequisites:
  <https://docs.docker.com/ai/sandboxes/get-started/>
- Security model:
  <https://docs.docker.com/ai/sandboxes/security/>
- Default security posture:
  <https://docs.docker.com/ai/sandboxes/security/defaults/>
- Clone-mode usage:
  <https://docs.docker.com/ai/sandboxes/usage/>
- Codex CLI flags:
  <https://docs.docker.com/reference/cli/sbx/create/codex/>
- Credentials:
  <https://docs.docker.com/ai/sandboxes/security/credentials/>
- Network policy:
  <https://docs.docker.com/ai/sandboxes/governance/local/>
- Disk sizing and diagnostics:
  <https://docs.docker.com/ai/sandboxes/troubleshooting/>
- Docker Desktop installation and terms:
  <https://docs.docker.com/desktop/setup/install/mac-install/>
- Inspect Docker sandbox:
  <https://inspect.aisi.org.uk/sandboxing.html>
- ControlArena setup:
  <https://control-arena.aisi.org.uk/>
