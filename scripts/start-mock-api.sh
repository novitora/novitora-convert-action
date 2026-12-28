#!/usr/bin/env bash
# SPDX-License-Identifier: MIT
# Copyright (c) 2026 Uptraff Ltd (Novitora). Licensed under the MIT License (see LICENSE).
# MIT applies to this client software and its associated documentation only; the Novitora service, API, and brand remain proprietary to Uptraff Ltd (https://novitora.com/terms).
# Usage: scripts/start-mock-api.sh — for .github/workflows/test.yml. Starts test/mock-api.ts in the background and
# puts its address into $GITHUB_ENV as MOCK_API, for the input `base-url`. Needs Node.js 24.2 or later.
set -euo pipefail
: "${GITHUB_ENV:?start-mock-api.sh runs inside GitHub Actions}"
root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
port_file="$(mktemp)"
nohup node "$root/test/mock-api.ts" "$port_file" > /dev/null 2>&1 &
for _ in $(seq 50); do [[ -s "$port_file" ]] && break; sleep 0.1; done
[[ -s "$port_file" ]] || { echo "::error::the mock API did not start"; exit 1; }
echo "MOCK_API=http://127.0.0.1:$(cat "$port_file")" >> "$GITHUB_ENV"
