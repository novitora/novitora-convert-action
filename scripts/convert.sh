#!/usr/bin/env bash
# SPDX-License-Identifier: MIT
# Copyright (c) 2026 Uptraff Ltd (Novitora). Licensed under the MIT License (see LICENSE).
# MIT applies to this client software and its associated documentation only; the Novitora service, API, and brand remain proprietary to Uptraff Ltd (https://novitora.com/terms).
# Usage: run by action.yml with the action's inputs in INPUT_* environment variables and the key in
# NOVITORA_API_KEY. Converts the files with the pinned novitora CLI, writes the `paths` and `json`
# outputs and a job summary, and exits with the CLI's exit code (0 all converted, 1 a file failed,
# 2 the inputs were wrong).
set -euo pipefail
: "${GITHUB_OUTPUT:?convert.sh runs inside GitHub Actions}"

fail() {
  echo "::error title=Novitora Convert::$1"
  exit 2
}

[[ -n "${NOVITORA_API_KEY:-}" ]] || fail "api-key is empty. Pass a secret, such as api-key: \${{ secrets.NOVITORA_API_KEY }}."
echo "::add-mask::${NOVITORA_API_KEY}"

to="$(printf '%s' "${INPUT_TO:-}" | tr -d '[:space:]')"
[[ "$to" =~ ^[A-Za-z0-9][A-Za-z0-9+_-]*$ ]] || fail "to must be a format such as pdf or webp, not \"${INPUT_TO:-}\"."
from="$(printf '%s' "${INPUT_FROM:-}" | tr -d '[:space:]')"
[[ -z "$from" || "$from" =~ ^[A-Za-z0-9][A-Za-z0-9+_-]*$ ]] || fail "from must be a format such as heic, not \"$from\"."
version="$(printf '%s' "${INPUT_CLI_VERSION:-}" | tr -d '[:space:]')"
[[ "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+(-[0-9A-Za-z.]+)?$ ]] || fail "cli-version must be an exact version such as 1.0.0, not \"$version\"."
out_dir="${INPUT_OUTPUT_DIR:-novitora-output}"
[[ -n "$out_dir" ]] || fail "output-dir is empty."

files=()
while IFS= read -r line || [[ -n "$line" ]]; do
  line="${line#"${line%%[![:space:]]*}"}"
  line="${line%"${line##*[![:space:]]}"}"
  [[ -n "$line" ]] && files+=("$line")
done <<< "${INPUT_FILES:-}"
(( ${#files[@]} > 0 )) || fail "files is empty. List files or patterns, one per line, such as docs/*.docx."

# Every value is attached to its flag with = and the files come after --, so no input can be read as
# another flag (such as --base-url, which would send the key to another host).
args=(convert "--to=$to" "--out=${out_dir%/}/" --overwrite --json)
[[ -n "$from" ]] && args+=("--from=$from")
while IFS= read -r line || [[ -n "$line" ]]; do
  line="${line#"${line%%[![:space:]]*}"}"
  line="${line%"${line##*[![:space:]]}"}"
  [[ -z "$line" ]] && continue
  [[ "$line" =~ ^[A-Za-z][A-Za-z0-9_]*= ]] || fail "options must be key=value, one per line, not \"$line\"."
  args+=("--option=$line")
done <<< "${INPUT_OPTIONS:-}"
args+=(-- "${files[@]}")

# The CLI goes into a folder of its own outside the workspace, from the public registry, with install scripts
# off. Flags beat every .npmrc and npm_config_* setting, so nothing in the repository being converted (a
# novitora package in node_modules, an .npmrc naming another registry for novitora or @novitora/sdk) decides
# which code runs with the key.
cli_dir="$(mktemp -d "${RUNNER_TEMP:-/tmp}/novitora-cli.XXXXXX")"
printf '{"private":true}\n' > "$cli_dir/package.json"
(cd "$cli_dir" && npm install --prefix "$cli_dir" --registry=https://registry.npmjs.org/ \
  --@novitora:registry=https://registry.npmjs.org/ --ignore-scripts --no-audit --no-fund \
  "novitora@${version}") >&2 || fail "could not install novitora@${version} from npm."
[[ -e "$cli_dir/node_modules/.bin/novitora" ]] || fail "novitora@${version} has no novitora command."

# Keep the key pointed at api.novitora.com unless running against a local loopback mock in tests.
if [[ -n "${NOVITORA_BASE_URL:-}" && ! "${NOVITORA_BASE_URL}" =~ ^http://127\.0\.0\.1(:[0-9]+)?(/.*)?$ ]]; then
  unset NOVITORA_BASE_URL
fi

report="$(mktemp)"
status=0
node "$cli_dir/node_modules/.bin/novitora" "${args[@]}" > "$report" || status=$?

if [[ ! -s "$report" ]]; then
  echo "json=[]" >> "$GITHUB_OUTPUT"
  echo "paths=" >> "$GITHUB_OUTPUT"
  exit "$status"
fi

node "$GITHUB_ACTION_PATH/scripts/outputs.mjs" "$report"
exit "$status"
