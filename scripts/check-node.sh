#!/usr/bin/env bash
# SPDX-License-Identifier: MIT
# Copyright (c) 2026 Uptraff Ltd (Novitora). Licensed under the MIT License (see LICENSE).
# MIT applies to this client software and its associated documentation only; the Novitora service, API, and brand remain proprietary to Uptraff Ltd (https://novitora.com/terms).
# Usage: run by action.yml. Writes setup=true to $GITHUB_OUTPUT when the runner has no Node.js 22.12 or
# newer, which the novitora CLI needs, so the action installs Node.js 24 for its own step only then.
set -euo pipefail
: "${GITHUB_OUTPUT:?check-node.sh runs inside GitHub Actions}"

setup=true
if command -v node >/dev/null 2>&1; then
  if node -e 'const [a, b] = process.versions.node.split(".").map(Number); process.exit(a > 22 || (a === 22 && b >= 12) ? 0 : 1)'; then
    setup=false
  fi
fi
echo "setup=$setup" >> "$GITHUB_OUTPUT"
