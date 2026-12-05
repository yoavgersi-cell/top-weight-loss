#!/usr/bin/env bash
# Usage: bash top-weight-loss/scripts/cloud-setup.sh      (from the directory that contains the checkout)
#        DRY_RUN=1 bash top-weight-loss/scripts/cloud-setup.sh   prints what it would do and changes nothing
#        REPO_DIR=<dir> ...                                       if the checkout is not ./top-weight-loss
#
# Cloud environment setup (draft: committed, not installed anywhere).
# Idempotent and non-interactive; a second run finds nothing to do.
#   1. npm ci in the checkout when node_modules is missing.
#   2. Delete .next build caches under .claude/worktrees/* (rebuilt by `npm run build`).
#   3. Remove agent worktrees whose branch is already in origin/main.
# What it never touches: the main checkout's files and .next, any branch or
# other ref (a removed worktree's branch stays), stashes, and any worktree
# that is locked, has a running process inside it, has uncommitted or
# untracked files (or ignored files other than build caches), is on a detached HEAD, or carries commits that are not in
# origin/main. A worktree counts as merged when its HEAD is an ancestor of
# origin/main, or when its whole diff against the merge base is already in
# origin/main as one commit (a squash merge, matched by patch id). Anything
# that cannot be proven merged is kept. A step that fails is reported and the
# script carries on; it always exits 0 so it cannot block a session start.
set -uo pipefail

REPO="$(pwd)/${REPO_DIR:-top-weight-loss}"
DRY="${DRY_RUN:-0}"
say() { printf '%s\n' "$*"; }
run() { if [ "$DRY" = "1" ]; then say "  [dry-run] $*"; else "$@"; fi; }

if [ ! -e "$REPO/.git" ] || [ ! -f "$REPO/package.json" ]; then
  say "cloud-setup: no checkout at $REPO (run from the directory that contains it, or set REPO_DIR). Nothing done."
  exit 0
fi
say "cloud-setup: $REPO$([ "$DRY" = "1" ] && printf ' (dry run)')"

# 1. Dependencies
if [ -d "$REPO/node_modules" ]; then
  say "1. node_modules present: skip install"
else
  say "1. node_modules missing: npm ci"
  (cd "$REPO" && run npm ci --no-audit --no-fund --loglevel=error) || say "  WARN npm ci failed; run it by hand"
fi

WT_ROOT="$REPO/.claude/worktrees"
if [ ! -d "$WT_ROOT" ]; then
  say "2-3. no $WT_ROOT: nothing to prune"
  exit 0
fi

# Directories some process is currently working in (a server, a build, an agent shell).
BUSY="$(for p in /proc/[0-9]*; do readlink "$p/cwd" 2>/dev/null; done | sort -u)"
busy() { printf '%s\n' "$BUSY" | grep -qE "^$1(/|\$)"; }
# Locked worktrees: an agent session holds them.
LOCKED="$(git -C "$REPO" worktree list --porcelain | awk '/^worktree /{w=substr($0,10)} /^locked/{print w}')"
locked() { printf '%s\n' "$LOCKED" | grep -qxF "$1"; }
in_use() { locked "$1" && { REASON="locked"; return 0; }; busy "$1" && { REASON="process running in it"; return 0; }; return 1; }

# 2. Build caches
say "2. .next caches under .claude/worktrees"
pruned=0; kept=0
for wt in "$WT_ROOT"/*/; do
  wt="${wt%/}"
  cache="$wt/.next"
  [ -d "$cache" ] && [ ! -L "$cache" ] || continue
  if in_use "$wt"; then say "  keep   $(basename "$wt")/.next ($REASON)"; kept=$((kept + 1)); continue; fi
  size="$(du -sh "$cache" 2>/dev/null | cut -f1)"
  say "  prune  $(basename "$wt")/.next ($size)"
  run rm -rf -- "$cache" && pruned=$((pruned + 1))
done
say "  $pruned pruned, $kept kept"

# 3. Merged worktrees
say "3. worktrees already merged into origin/main"
timeout 60 git -C "$REPO" fetch -q origin main 2>/dev/null || say "  note: could not fetch origin/main, using the local copy"
if ! git -C "$REPO" rev-parse -q --verify origin/main >/dev/null; then
  say "  no origin/main ref: skip"
  exit 0
fi
squash_merged() { # $1 = commit; true when its diff from the merge base is one commit on origin/main
  local base tree probe
  base="$(git -C "$REPO" merge-base origin/main "$1")" || return 1
  tree="$(git -C "$REPO" rev-parse "$1^{tree}")" || return 1
  probe="$(git -C "$REPO" commit-tree "$tree" -p "$base" -m probe)" || return 1
  case "$(git -C "$REPO" cherry origin/main "$probe" 2>/dev/null)" in "- "*) return 0 ;; *) return 1 ;; esac
}
removed=0; kept=0
while IFS=$'\t' read -r wt head branch; do
  case "$wt" in "$WT_ROOT"/*) ;; *) continue ;; esac
  name="$(basename "$wt")"
  keep() { say "  keep   $name ($1)"; kept=$((kept + 1)); }
  [ -d "$wt" ] || { keep "directory missing; left for git worktree prune"; continue; }
  if in_use "$wt"; then keep "$REASON"; continue; fi
  [ -n "$branch" ] || { keep "detached HEAD"; continue; }
  if [ -n "$(git -C "$wt" status --porcelain 2>/dev/null || echo unknown)" ]; then keep "uncommitted or untracked files"; continue; fi
  # Ignored files go with the worktree, so only caches may be there (not .env files, inbox screenshots, logs).
  extra="$(git -C "$wt" status --porcelain --ignored 2>/dev/null | sed -n 's/^!! //p' | grep -vxE 'node_modules/?|\.next/?|next-env\.d\.ts|.*\.tsbuildinfo' | head -1)"
  if [ -n "$extra" ]; then keep "ignored file that is not a cache: $extra"; continue; fi
  if git -C "$REPO" merge-base --is-ancestor "$head" origin/main 2>/dev/null; then how="ancestor of origin/main"
  elif squash_merged "$head"; then how="squash-merged"
  else keep "unmerged commits on $branch"; continue; fi
  say "  remove $name ($branch, $how; branch ref kept)"
  # No --force: git itself refuses if the tree turned dirty or got locked meanwhile.
  run git -C "$REPO" worktree remove "$wt" && removed=$((removed + 1)) || say "  WARN git refused to remove $name; left in place"
done < <(git -C "$REPO" worktree list --porcelain | awk '
  /^worktree /{w=substr($0,10); h=""; b=""} /^HEAD /{h=$2} /^branch /{b=substr($0,19)}
  /^$/{if(w!="")print w"\t"h"\t"b; w=""} END{if(w!="")print w"\t"h"\t"b}')
say "  $removed removed, $kept kept"
say "cloud-setup: done"
exit 0
