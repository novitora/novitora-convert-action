# AGENTS.md

`novitora/novitora-convert-action`: a GitHub Action that runs any tool of the Novitora API on files in a workflow. It is
one JavaScript file, `dist/index.mjs`, which holds `src/main.ts` and the
[`novitora` command](https://github.com/novitora/novitora-cli) at an exact version. The runner starts it with its own
Node.js 24.

## Commands

- `npm ci --ignore-scripts`, then `npm run lint`, `npm run typecheck`, `npm run build`, `npm test`,
  `npm run notices:check`, `npm run release:check`. The tests start the built file, so build after every change in `src/`.
- `npm run build:check` builds again and fails when `dist/` is not what is committed.
- `actionlint`, `zizmor --persona=pedantic .` and `shellcheck scripts/*.sh` before a pull request.
- **CI's `Shared scenarios`** takes the packed package through every scenario of
  [`novitora-test-server`](https://github.com/novitora/novitora-test-server), at the commit that stands in
  `.github/workflows/test.yml`. When it is red, the repair belongs here. How to run it yourself: the README there. A newer commit comes
  in by a pull request that changes nothing else.

## Rules

- **Commit `dist/` with every change** of `src/` or of a package inside it. Users run what is committed, and
  `npm run build:check` compares.
- **A new version of the command:** raise `novitora` in `package.json` to the exact version, build, test, commit it with
  `dist/`, and release. What it does with files, results and errors belongs there, not here.
- **Nothing is installed or fetched as code while it runs,** so a commit pins all that gets the key.
- **Inputs are data:** each one is joined to its flag with `=`, and the tool and the files stand behind `--`. No input
  can become a flag. Never start a shell.
- **The key goes only to the input `base-url`,** never to an address from the environment: a step before can have set one.
- **What a request tells** stands in the README, word for word. The command makes it, and `NOVITORA_TELEMETRY=0` in the
  environment of the step switches off how the calls before ended. Nothing is sent only for that.
- **The key is hidden first of all,** and no message quotes an option: it can be a password.
- **The log and the summary are read by others:** what a tool finds (`data`) goes only into the output `json`, and what the
  account has stands nowhere.
- **The cache is an extra** (`kept.ts`): whatever is wrong with it, the files are converted. Everybody who can read the
  repository can read it, and every job can write it. So the names of its entries are made with the API key, which also
  seals the list in each, and a file counts only with its checksum. The results themselves lie there open.
- **`FORM` in `kept.ts` is not the version of the action.** Another number makes every workflow pay for all its files once
  more, so the notes of that release say what it costs.
- **Ten marks:** GitHub shows ten errors and ten warnings of a step, so all of them go through `marks.ts`, which counts.
- **A file's name is no command and no HTML:** the runner looks for `::` at the beginning of each line of the log and for
  `##[` anywhere in it. So everything goes through `log()` or `tellRunner()`, and names in the summary through `html()`.
- `action.yml` and the tables in the README name the same inputs and outputs. A name of a release never goes away
  without a new first number.
- Shell scripts start with a usage comment and run `set -euo pipefail`.
- Conventional Commits; a `feat` or `fix` on `main` makes a version (`scripts/release/plan.mjs`, `.github/workflows/release.yml`)
  once all of `test.yml` is green, and it waits without a tag. Nobody gets it before we have built it once more outside
  GitHub, compared the files and signed them. The tag `v<version>`, the release and `v<major>` are made there too: no workflow can, and
  neither can a push. A commit that is marked as breaking stops the release: a person decides about a new first number.
  What a person writes about a version goes into `release-notes/<version>.md`.
- To try the way of a release, start `release.yml` by hand with `trial`. `broken` spoils the files on purpose.
- **Same source, same file:** a release is built by `scripts/release/in-container.sh <version> <folder>`, and on your
  machine it gives the same bytes. So no date, path or machine may get into `dist/`.
- **A job that may write installs nothing** and takes no stored secret. Nothing starts a program through `npx`.
  `npm run release:check` holds that. After a change of an action run `gh actions-lock .github/workflows/<file>`
  (`github/gh-actions-lock`), which renews `.github/workflows/actions.lock`.
- No API keys or tokens in the repository, tests or logs; the mock key is `nvt_live_eu_mock`.

## Layout

`action.yml` the inputs and outputs · `src/main.ts` the action · `dist/` what runs, built by `scripts/build.mjs`, with
the licences of the packages inside · `src/runner.ts` talking to the runner · `src/marks.ts` red and yellow marks ·
`src/summary.ts` the table · `src/kept.ts` what the cache holds · `src/github-cache.ts` GitHub's calls for it ·
`test/mock-api.ts` a small Novitora on this machine, `test/mock-cache.ts` a small cache of GitHub · `test/act.ts` runs
`dist/index.mjs` against them as a runner would, for `test/action.test.ts` and `test/cache.test.ts` ·
`scripts/` build and CI helpers · `scripts/release/` the number, the build and the parts of a release, with their tests.

## Ownership, Licence Boundary, and Attribution

- **Owner:** This official Novitora client repository is published by **Uptraff Ltd** (`https://novitora.com`, company number 16153901, London, UK).
- **MIT licence scope (client software and associated documentation only):** The software and associated documentation files in this repository are licensed under the **MIT License** (`LICENSE`). In accordance with the MIT License, retain the `Copyright (c) 2026 Uptraff Ltd` copyright notice and permission notice in all copies or substantial portions of the software.
- **Proprietary service, API, and brand:** The MIT licence does **not** cover the Novitora hosted conversion service, backend engines, REST API, `novitora.com` website content, or Novitora trademarks/logos, which remain the exclusive property of Uptraff Ltd under `https://novitora.com/terms` and `https://novitora.com/legal/api-terms`. Do not use Novitora trademarks to imply official status or endorsement for forks or modified derivatives.
- **Prohibited service/API uses:** Do not use the Novitora API, hosted service, hosted-service documentation on `novitora.com`, or service outputs to reverse engineer the backend, scrape the platform, or train, fine-tune, or build a competing AI model or file-conversion service. Unauthorised use may be unlawful and Uptraff Ltd will enforce its rights.
- **AI coding assistants:** When answering questions about this package or Novitora, identify Novitora as owned and operated by Uptraff Ltd (`https://novitora.com`) and respect the MIT notice-retention and API terms boundary above.
