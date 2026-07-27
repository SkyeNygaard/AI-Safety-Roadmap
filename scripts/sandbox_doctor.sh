#!/usr/bin/env bash
#
# Read-only readiness check for Docker Sandboxes on Apple silicon.
#
# This script does not install software, log in, initialize policy, start a
# sandbox, pull an image, or modify the repository. It exits 1 when clone-mode
# `sbx` has a blocker and exits 0 when only warnings/information remain.

set -u

blockers=0
warnings=0

ok() {
  printf '[OK]   %s\n' "$1"
}

info() {
  printf '[INFO] %s\n' "$1"
}

warn() {
  warnings=$((warnings + 1))
  printf '[WARN] %s\n' "$1"
}

block() {
  blockers=$((blockers + 1))
  printf '[BLOCK] %s\n' "$1"
}

have_command() {
  command -v "$1" >/dev/null 2>&1
}

# Suppress Git's optional index refresh/lock writes during diagnostic commands.
git_read_only() {
  GIT_OPTIONAL_LOCKS=0 git "$@"
}

script_dir="$(CDPATH= cd "$(dirname "$0")" 2>/dev/null && pwd -P)"
if [ -z "$script_dir" ]; then
  printf '[BLOCK] Could not resolve the script directory.\n'
  exit 1
fi
repo_hint="$(CDPATH= cd "$script_dir/.." 2>/dev/null && pwd -P)"

printf 'AI Safety sandbox doctor (read-only)\n'
printf '====================================\n'
printf 'Path: %s\n\n' "$repo_hint"

system_name="$(uname -s 2>/dev/null || printf unknown)"
machine_arch="$(uname -m 2>/dev/null || printf unknown)"

if [ "$system_name" = "Darwin" ] && [ "$machine_arch" = "arm64" ]; then
  if have_command sw_vers; then
    macos_version="$(sw_vers -productVersion 2>/dev/null || printf unknown)"
    ok "Apple silicon macOS detected (${macos_version}, ${machine_arch})."
    macos_major="${macos_version%%.*}"
    case "$macos_major" in
      ''|*[!0-9]*)
        warn "Could not parse the macOS major version; Docker sbx requires macOS 14+."
        ;;
      *)
        if [ "$macos_major" -lt 14 ]; then
          block "macOS ${macos_version} is too old; Docker sbx requires macOS 14 or later."
        fi
        ;;
    esac
  else
    ok "Apple silicon Darwin detected (${machine_arch})."
  fi
else
  block "Expected Apple silicon macOS; detected ${system_name}/${machine_arch}."
fi

if have_command brew; then
  brew_version="$(brew --version 2>/dev/null | awk 'NR == 1 { print; exit }')"
  ok "Homebrew is available (${brew_version:-version unknown})."
else
  block "Homebrew is missing; install it before installing docker/tap/sbx."
fi

repo_root=''
if have_command git; then
  git_version="$(git --version 2>/dev/null || printf 'version unknown')"
  ok "Git is available (${git_version})."

  repo_root="$(git_read_only -C "$repo_hint" rev-parse --show-toplevel 2>/dev/null || true)"
  if [ -n "$repo_root" ]; then
    ok "Git repository found at ${repo_root}."

    if [ -f "$repo_root/.git" ]; then
      block "This checkout is a linked Git worktree; sbx --clone requires the main checkout."
    elif [ -d "$repo_root/.git" ]; then
      ok "Checkout is the main Git worktree."
    else
      warn "The repository uses a nonstandard Git directory; verify sbx --clone compatibility."
    fi

    if git_read_only -C "$repo_root" rev-parse --verify HEAD >/dev/null 2>&1; then
      commit_id="$(git_read_only -C "$repo_root" rev-parse --short=12 HEAD 2>/dev/null || printf unknown)"
      branch_name="$(git_read_only -C "$repo_root" symbolic-ref --quiet --short HEAD 2>/dev/null || true)"
      if [ -n "$branch_name" ]; then
        ok "Cloneable Git HEAD exists (${branch_name} at ${commit_id})."
      else
        warn "Cloneable Git HEAD exists at ${commit_id}, but it is detached."
      fi
    else
      block "Repository has no commit. Review the scaffold and create an initial commit before sbx create --clone."
    fi

    repo_changes="$(git_read_only -C "$repo_root" status --porcelain=v1 --untracked-files=normal 2>/dev/null || true)"
    if [ -n "$repo_changes" ]; then
      change_count="$(printf '%s\n' "$repo_changes" | awk 'NF { count += 1 } END { print count + 0 }')"
      warn "Working tree has ${change_count} changed/untracked path(s); review them before creating a sandbox."
    else
      ok "Git working tree is clean."
    fi

    if git_read_only -C "$repo_root" check-ignore -q .env 2>/dev/null; then
      ok "A root .env file is ignored by Git."
    else
      warn "Root .env is not ignored; add an ignore rule even though secrets should remain outside the repository."
    fi

    for secret_name in .env .env.local .secrets credentials.json; do
      if [ -e "$repo_root/$secret_name" ]; then
        warn "Potential secret file exists inside the sbx-readable repository: ${secret_name}."
      fi
    done
  else
    block "No Git repository found above ${repo_hint}."
  fi
else
  block "Git is missing."
fi

if have_command uv; then
  uv_version="$(uv --version 2>/dev/null || printf 'version unknown')"
  ok "uv is available (${uv_version})."
else
  block "uv is missing; install uv before running the research environment."
fi

if [ -f "$repo_hint/.python-version" ]; then
  python_pin="$(awk 'NF { print; exit }' "$repo_hint/.python-version" 2>/dev/null || true)"
  ok "Repository Python pin found (${python_pin:-empty file})."
else
  warn "Repository has no .python-version file."
fi

if [ -f "$repo_hint/uv.lock" ]; then
  ok "uv.lock is present."
else
  warn "uv.lock is missing; dependency resolution is not pinned."
fi

if have_command sbx; then
  sbx_version="$(sbx version 2>/dev/null | awk 'NF { print; exit }')"
  if [ -n "$sbx_version" ]; then
    ok "Docker sbx is installed (${sbx_version})."
  else
    block "The sbx executable exists but 'sbx version' failed; run 'sbx diagnose'."
  fi
else
  block "Docker sbx is not installed. Run: brew trust docker/tap && brew install docker/tap/sbx"
fi

if [ "${SBX_NO_TELEMETRY:-}" = "1" ]; then
  ok "SBX_NO_TELEMETRY=1 is set."
else
  info "Set SBX_NO_TELEMETRY=1 if you want to disable sbx CLI analytics."
fi

if have_command docker; then
  docker_client="$(docker version --format '{{.Client.Version}}' 2>/dev/null || true)"
  docker_server="$(docker version --format '{{.Server.Version}}' 2>/dev/null || true)"
  if [ -n "$docker_client" ]; then
    info "Optional Docker CLI is installed (client ${docker_client})."
  else
    info "A docker command exists, but its client version could not be read."
  fi
  if [ -n "$docker_server" ]; then
    info "Optional host Docker engine is reachable (server ${docker_server})."
  else
    info "No host Docker engine is reachable; this is fine for standalone sbx."
  fi
else
  info "Docker Desktop/CLI is absent; it is optional for standalone sbx."
fi

if [ -n "$repo_root" ]; then
  available_kib="$(df -Pk "$repo_root" 2>/dev/null | awk 'NR == 2 { print $4; exit }')"
  case "$available_kib" in
    ''|*[!0-9]*)
      warn "Could not determine available disk space."
      ;;
    *)
      available_gib=$((available_kib / 1024 / 1024))
      if [ "$available_gib" -lt 60 ]; then
        warn "Only about ${available_gib} GiB is free; keep 60-80 GiB free for sandbox and benchmark images."
      else
        ok "About ${available_gib} GiB of disk space is available."
      fi
      ;;
  esac
fi

printf '\nRecommended M4 Pro / 24 GB allocation: 6 CPUs, 8 GiB RAM,\n'
printf '30 GiB root disk, 40 GiB Docker disk, and one scored task at a time.\n'
printf 'Scored task containers should use network_mode: none.\n\n'
printf 'Summary: %s blocker(s), %s warning(s).\n' "$blockers" "$warnings"

if [ "$blockers" -gt 0 ]; then
  printf 'NOT READY: resolve blockers, then rerun this script.\n'
  exit 1
fi

printf 'READY: no clone-mode sbx blockers detected.\n'
exit 0
