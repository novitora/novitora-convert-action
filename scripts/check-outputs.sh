#!/usr/bin/env bash
# SPDX-License-Identifier: MIT
# Copyright (c) 2026 Uptraff Ltd (Novitora). Licensed under the MIT License (see LICENSE).
# MIT applies to this client software and its associated documentation only; the Novitora service, API, and brand remain proprietary to Uptraff Ltd (https://novitora.com/terms).
# Usage: PATHS=... JSON=... scripts/check-outputs.sh <expected paths, one per line>
# For .github/workflows/test.yml: fails unless the action's `paths` output is exactly the expected list,
# its `json` output has one entry per path, and every listed file exists.
set -euo pipefail
expected="${1:?expected paths}"
[[ "${PATHS:-}" == "$expected" ]] || { echo "::error::paths was '${PATHS:-}', expected '$expected'"; exit 1; }
count="$(node -e 'console.log(JSON.parse(process.env.JSON).length)')"
[[ "$count" == "$(printf '%s\n' "$expected" | grep -c .)" ]] || { echo "::error::json has $count entries"; exit 1; }
while IFS= read -r path; do
  [[ -s "$path" ]] || { echo "::error::$path is missing or empty"; exit 1; }
done <<< "$expected"
echo "outputs ok: $(printf '%s' "$expected" | tr '\n' ' ')"
