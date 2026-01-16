#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")"; pwd)"
REPO_URL="https://github.com/dieringe/chargebee-js-wrappers"

if ! command -v git >/dev/null 2>&1; then
  echo "git is required." >&2
  exit 1
fi

if ! command -v npm >/dev/null 2>&1; then
  echo "npm is required." >&2
  exit 1
fi

ANGULAR_DIR="$ROOT_DIR/chargebee-js-angular"
ANGULAR_PKG_JSON="$ANGULAR_DIR/projects/chargebee-js-angular-wrapper/package.json"
DIST_DIR="$ANGULAR_DIR/dist/chargebee-js-angular-wrapper"

if [[ ! -d "$ANGULAR_DIR" ]]; then
  echo "Expected Angular project at $ANGULAR_DIR." >&2
  exit 1
fi

if [[ ! -f "$ANGULAR_PKG_JSON" ]]; then
  echo "Expected package.json at $ANGULAR_PKG_JSON." >&2
  exit 1
fi

VERSION="$(node -p "require('${ANGULAR_PKG_JSON}').version")"
if [[ -z "$VERSION" || "$VERSION" == "undefined" ]]; then
  echo "Could not determine version from $ANGULAR_PKG_JSON." >&2
  exit 1
fi
BRANCH="$VERSION"
COMMIT_MSG="Angular: v${VERSION}"

pushd "$ANGULAR_DIR" >/dev/null
if [[ "${SKIP_INSTALL:-}" != "1" ]]; then
  npm ci
fi
npm run build
popd >/dev/null

if [[ ! -d "$DIST_DIR" ]]; then
  echo "Build output not found at $DIST_DIR." >&2
  exit 1
fi

WORKTREE_DIR="$(mktemp -d "${TMPDIR:-/tmp}/chargebee-angular-dist.XXXXXX")"

cleanup() {
  if [[ "${KEEP_WORKTREE:-0}" == "1" ]]; then
    echo "Worktree retained at $WORKTREE_DIR"
  else
    git -C "$ROOT_DIR" worktree remove --force "$WORKTREE_DIR" >/dev/null 2>&1 || true
    rm -rf "$WORKTREE_DIR"
  fi
}
trap cleanup EXIT

git -C "$ROOT_DIR" worktree add -B "$BRANCH" "$WORKTREE_DIR" >/dev/null

find "$WORKTREE_DIR" -mindepth 1 -maxdepth 1 ! -name ".git" -exec rm -rf {} +
cp -a "$DIST_DIR"/. "$WORKTREE_DIR"/

git -C "$WORKTREE_DIR" add -A

if git -C "$WORKTREE_DIR" diff --cached --quiet; then
  echo "No changes to commit on $BRANCH."
else
  git -C "$WORKTREE_DIR" commit -m "$COMMIT_MSG"
fi

COMMIT_SHA="$(git -C "$WORKTREE_DIR" rev-parse HEAD)"

echo "Updated $BRANCH with built dist at repo root."
echo "WARNING: Push $BRANCH to your remote before using the URL below."
echo "${REPO_URL}#${COMMIT_SHA}"
echo "${COMMIT_SHA}"
