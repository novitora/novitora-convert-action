# AGENTS.md

`novitora/novitora-convert-action`: a composite GitHub Action that converts files in a workflow by running the
[`novitora` CLI](https://github.com/novitora/novitora-cli) at an exact version against the Novitora API.

## Commands

- `test/run.sh` runs `scripts/convert.sh` the way `action.yml` does against `test/mock-api.mjs` and checks its outputs,
  summary and exit codes. Set `NOVITORA_CLI_JS` to a built CLI (`dist/cli.js`) to test an unpublished one; otherwise
  it fetches `cli-version` from npm.
- `actionlint`, `zizmor --persona=pedantic .` and `shellcheck scripts/*.sh test/run.sh` before a pull request.
- `.github/workflows/example.yml` runs a real conversion on that key's account against production with the released
  `@v1`; run it by hand only, it needs the `NOVITORA_API_KEY` secret.

## Rules

- Inputs reach the scripts only through `env:`, never inside `run:`; `convert.sh` validates each one before use.
- The key is masked first thing and never logged.
- The CLI is installed by `npm install` into a fresh folder under `RUNNER_TEMP`, with both registries named and
  `--ignore-scripts`, never run with `npx` from the workspace: the repository being converted must not choose the
  code that gets the key (`test/run.sh` checks it).
- `cli-version` defaults to the exact CLI version this release was tested with; bump it, run the checks, and release.
- Every shell step lives in `scripts/`, starts with a usage comment and runs `set -euo pipefail`.
- Conventional Commits; a `feat` or `fix` on `main` releases `v<version>` and moves `v<major>`
  (`.releaserc.json`, `scripts/move-major-tag.sh`). Never move a version tag by hand.
- No API keys or tokens in the repository, tests or logs; the mock key is `ak_mock`.

## Layout

`action.yml` the action, `scripts/` its steps and the CI helpers, `test/` the mock API, the checks and a sample Word
file, `.release/` pinned release tooling.
