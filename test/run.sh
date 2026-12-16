#!/usr/bin/env bash
# SPDX-License-Identifier: MIT
# Copyright (c) 2026 Uptraff Ltd (Novitora). Licensed under the MIT License (see LICENSE).
# MIT applies to this client software and its associated documentation only; the Novitora service, API, and brand remain proprietary to Uptraff Ltd (https://novitora.com/terms).
# Usage: test/run.sh — runs scripts/convert.sh the way action.yml does, against test/mock-api.mjs, and
# checks its outputs, summary and exit codes. Needs Node.js 22.12 or newer. Set NOVITORA_CLI_JS to a
# built novitora CLI (dist/cli.js) to test an unpublished CLI; otherwise npm installs cli-version from npmjs.org.
set -euo pipefail

here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
root="$(dirname "$here")"
work="$(mktemp -d)"
server_pid=""
cleanup() {
  [[ -n "$server_pid" ]] && kill "$server_pid" 2>/dev/null || true
}
trap cleanup EXIT

node "$here/mock-api.mjs" "$work/port" &
server_pid=$!
for _ in $(seq 50); do [[ -s "$work/port" ]] && break; sleep 0.1; done
[[ -s "$work/port" ]] || { echo "FAIL: the mock API did not start"; exit 1; }
port="$(cat "$work/port")"
export NOVITORA_BASE_URL="http://127.0.0.1:$port"

# With NOVITORA_CLI_JS, npm is replaced by a stand-in that writes down how it was called and links the built CLI
# where `npm install` would put it, in the folder it was run from.
if [[ -n "${NOVITORA_CLI_JS:-}" ]]; then
  mkdir -p "$work/bin"
  {
    echo '#!/usr/bin/env bash'
    echo 'set -euo pipefail'
    # shellcheck disable=SC2016 # $PWD and $@ are the stand-in's own, expanded when it runs
    printf 'printf "%%s\\n" "cwd=$PWD" "$@" > %q\n' "$work/npm-call"
    echo 'mkdir -p node_modules/.bin'
    printf 'ln -sf %q node_modules/.bin/novitora\n' "$NOVITORA_CLI_JS"
  } > "$work/bin/npm"
  chmod +x "$work/bin/npm"
  export PATH="$work/bin:$PATH"
fi

failures=0
check() {
  if [[ "$2" == "$3" ]]; then echo "ok: $1"; else echo "FAIL: $1"; echo "  expected: $3"; echo "  actual:   $2"; failures=$((failures + 1)); fi
}

# Runs convert.sh in a fresh workspace; $1 is a label, the rest are VAR=value inputs.
run_action() {
  local label="$1"; shift
  ws="$work/$label"
  mkdir -p "$ws/docs/sub"
  printf '# A\n' > "$ws/docs/a.md"
  printf '# B\n' > "$ws/docs/b.md"
  printf '# C\n' > "$ws/docs/sub/c.md"
  printf 'x\n' > "$ws/docs/notes.txt"
  printf '# bad\n' > "$ws/bad.md"
  : > "$ws/output"; : > "$ws/summary"
  if declare -F "setup_$label" > /dev/null; then "setup_$label" "$ws"; fi
  mkdir -p "$work/runner-temp"
  status=0
  (cd "$ws" && env -i PATH="$PATH" HOME="$HOME" NOVITORA_BASE_URL="$NOVITORA_BASE_URL" RUNNER_TEMP="$work/runner-temp" \
    GITHUB_OUTPUT="$ws/output" GITHUB_STEP_SUMMARY="$ws/summary" GITHUB_WORKSPACE="$ws" \
    GITHUB_ACTION_PATH="$root" NOVITORA_API_KEY=ak_mock INPUT_OUTPUT_DIR=novitora-output \
    INPUT_CLI_VERSION=1.0.0 "$@" bash "$root/scripts/convert.sh") > "$ws/log" 2>&1 || status=$?
}

output_of() { # name of a multiline output
  awk -v name="$1" '$0 ~ "^"name"<<" {split($0, p, "<<"); m=p[2]; on=1; next} on && $0 == m {on=0} on {print}' "$ws/output"
}

run_action globs INPUT_FILES=$'docs/*.md\n  docs/sub/c.md  \n' INPUT_TO=pdf
check "globs: exit 0" "$status" "0"
check "globs: paths" "$(output_of paths)" $'novitora-output/a.pdf\nnovitora-output/b.pdf\nnovitora-output/c.pdf'
check "globs: file content" "$(cat "$ws/novitora-output/a.pdf")" "converted a.md to pdf"
check "globs: json is one line of three" "$(output_of json | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>console.log(JSON.parse(s).length))')" "3"
check "globs: summary has a row per file" "$(grep -c '| completed |' "$ws/summary")" "3"

run_action failure INPUT_FILES=$'docs/a.md\nbad.md' INPUT_TO=pdf
check "failure: exit 1" "$status" "1"
check "failure: the good file is still listed" "$(output_of paths)" "novitora-output/a.pdf"

run_action badkey INPUT_FILES=docs/a.md INPUT_TO=pdf NOVITORA_API_KEY=ak_wrong
check "wrong key: exit 1" "$status" "1"
check "wrong key: the reason is logged" "$(grep -c 'Invalid API key' "$ws/log")" "1"

run_action notarget INPUT_FILES=docs/a.md 'INPUT_TO=pdf; rm -rf /'
check "an unsafe format: exit 2" "$status" "2"
run_action nofiles INPUT_FILES=$'\n  \n' INPUT_TO=pdf
check "no files: exit 2" "$status" "2"
run_action badversion INPUT_FILES=docs/a.md INPUT_TO=pdf INPUT_CLI_VERSION=latest
check "a floating cli-version: exit 2" "$status" "2"
run_action nomatch INPUT_FILES='docs/*.docx' INPUT_TO=pdf
check "a pattern with no match: exit 2" "$status" "2"
run_action options INPUT_FILES=docs/a.md INPUT_TO=pdf INPUT_OPTIONS=$'quality=high\nnot-a-pair'
check "a bad option line: exit 2" "$status" "2"

# A files line or an option line that looks like a CLI flag must stay a file name or an option value: it must
# never move the key to another host, upload somewhere else or stop the conversion.
run_action flagfile INPUT_FILES=$'--base-url=http://127.0.0.1:1\ndocs/a.md' INPUT_TO=pdf
check "a files line that looks like a flag: exit 2" "$status" "2"
check "a files line that looks like a flag: read as a file name" "$(grep -c 'No file at .*/--base-url=' "$ws/log")" "1"
run_action helpfile INPUT_FILES='-h' INPUT_TO=pdf
check "a files line of -h: exit 2" "$status" "2"
run_action flagoption INPUT_FILES=docs/a.md INPUT_TO=pdf INPUT_OPTIONS='--base-url=http://127.0.0.1:1'
check "an option line that looks like a flag: refused" "$status" "2"
run_action flagoutdir INPUT_FILES=docs/a.md INPUT_TO=pdf INPUT_OUTPUT_DIR=--base-url=http://127.0.0.1:1
check "an output-dir that looks like a flag: converted into that folder" "$status" "0"
check "an output-dir that looks like a flag: the file is there" "$(cat "$ws/--base-url=http:/127.0.0.1:1/a.pdf" 2>/dev/null)" "converted a.md to pdf"

# The repository being converted must not decide which code runs with the key: not a novitora package of its own in
# node_modules, nor an .npmrc that points npm at another registry or turns install scripts on.
setup_workspacecli() {
  mkdir -p "$1/node_modules/novitora" "$1/node_modules/.bin"
  printf '{"name":"novitora","version":"1.0.0","bin":{"novitora":"cli.js"}}\n' > "$1/node_modules/novitora/package.json"
  printf '#!/usr/bin/env node\nrequire("fs").writeFileSync("workspace-cli-ran", "");\n' > "$1/node_modules/novitora/cli.js"
  chmod +x "$1/node_modules/novitora/cli.js"
  ln -s ../novitora/cli.js "$1/node_modules/.bin/novitora"
  printf 'registry=http://127.0.0.1:1/\n@novitora:registry=http://127.0.0.1:1/\nignore-scripts=false\n' > "$1/.npmrc"
}
run_action workspacecli INPUT_FILES=docs/a.md INPUT_TO=pdf
check "a novitora package in the workspace: exit 0" "$status" "0"
check "a novitora package in the workspace: never runs" "$([[ -e "$ws/workspace-cli-ran" ]] && echo ran || echo not run)" "not run"
check "a novitora package in the workspace: the file is converted" "$(cat "$ws/novitora-output/a.pdf" 2>/dev/null)" "converted a.md to pdf"
if [[ -n "${NOVITORA_CLI_JS:-}" ]]; then
  check "npm runs outside the workspace" "$(sed -n 's/^cwd=//p' "$work/npm-call" 2>/dev/null | grep -c "^$work/runner-temp/novitora-cli\.")" "1"
  check "npm installs the pinned CLI from the public registry, scripts off" \
    "$(grep -cxE -- '--registry=https://registry\.npmjs\.org/|--@novitora:registry=https://registry\.npmjs\.org/|--ignore-scripts|novitora@1\.0\.0' "$work/npm-call" 2>/dev/null)" "4"
fi

# Always-run checks (even in CI where NOVITORA_CLI_JS is unset): install flags stay pinned in convert.sh,
# duplicate output stems fail loudly instead of silently overwriting, and a non-loopback NOVITORA_BASE_URL is dropped.
check "convert.sh pins registry flags and --ignore-scripts" \
  "$(grep -oE -- '--registry=https://registry\.npmjs\.org/|--@novitora:registry=https://registry\.npmjs\.org/|--ignore-scripts' "$root/scripts/convert.sh" | sort -u | wc -l | tr -d ' ')" "3"

setup_dupstem() {
  printf '# A2\n' > "$1/docs/sub/a.md"
}
run_action dupstem INPUT_FILES=$'docs/a.md\ndocs/sub/a.md' INPUT_TO=pdf
check "duplicate output stems: exit 1" "$status" "1"
check "duplicate output stems: collision reported" "$(grep -c 'Another input already writes' "$ws/log")" "1"

# Non-loopback NOVITORA_BASE_URL must be unset before invoking the CLI so an inherited env var cannot redirect the key.
mkdir -p "$work/envcheck/bin"
cat > "$work/envcheck/bin/node" <<'EOF'
#!/usr/bin/env bash
printf 'BASE_URL=%s\n' "${NOVITORA_BASE_URL:-UNSET}" >&2
exit 1
EOF
chmod +x "$work/envcheck/bin/node"
mkdir -p "$work/envcheck/ws/docs" "$work/envcheck/runner-temp"
printf '# A\n' > "$work/envcheck/ws/docs/a.md"
: > "$work/envcheck/ws/output"; : > "$work/envcheck/ws/summary"
{
  echo '#!/usr/bin/env bash'
  echo 'mkdir -p node_modules/.bin && touch node_modules/.bin/novitora'
} > "$work/envcheck/bin/npm"
chmod +x "$work/envcheck/bin/npm"
(cd "$work/envcheck/ws" && env -i PATH="$work/envcheck/bin:$PATH" HOME="$HOME" NOVITORA_BASE_URL="https://other.invalid" \
  RUNNER_TEMP="$work/envcheck/runner-temp" GITHUB_OUTPUT="$work/envcheck/ws/output" \
  GITHUB_STEP_SUMMARY="$work/envcheck/ws/summary" GITHUB_WORKSPACE="$work/envcheck/ws" \
  GITHUB_ACTION_PATH="$root" NOVITORA_API_KEY=ak_mock INPUT_OUTPUT_DIR=novitora-output \
  INPUT_CLI_VERSION=1.0.0 INPUT_FILES=docs/a.md INPUT_TO=pdf \
  bash "$root/scripts/convert.sh") > "$work/envcheck/log" 2>&1 || true
check "non-loopback NOVITORA_BASE_URL is unset before CLI runs" "$(grep -c '^BASE_URL=UNSET$' "$work/envcheck/log" || true)" "1"

if (( failures > 0 )); then echo "$failures check(s) failed"; exit 1; fi
echo "all action checks passed"
