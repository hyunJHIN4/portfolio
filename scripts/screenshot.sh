#!/usr/bin/env bash
# Wrapper that sets up the local-only Node 20 toolchain and Chromium shared
# libs needed by Playwright in this container (see scripts/screenshot.mjs
# for why), then runs the screenshot script.
#
# Usage: scripts/screenshot.sh [--url URL] [--out PATH] [--width PX] [--height PX] [--wait MS]
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

NODE20_BIN="$REPO_ROOT/.tools/node-v20.18.1-linux-x64/bin"
EXTRA_LIBS="$REPO_ROOT/.tools/debs/extracted/usr/lib/x86_64-linux-gnu"

if [ -d "$NODE20_BIN" ]; then
  export PATH="$NODE20_BIN:$PATH"
fi

if [ -d "$EXTRA_LIBS" ]; then
  export LD_LIBRARY_PATH="$EXTRA_LIBS${LD_LIBRARY_PATH:+:$LD_LIBRARY_PATH}"
fi

exec node "$REPO_ROOT/scripts/screenshot.mjs" "$@"
