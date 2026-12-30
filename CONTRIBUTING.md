# Contributing

Bug reports and pull requests are welcome. For anything larger than a fix, open an issue first so we can agree on
the approach.

## Working on the action

```sh
npm ci --ignore-scripts
npm run lint
npm run typecheck
npm run build && npm test
```

GitHub runs `dist/index.mjs`, so commit it together with your change in `src/`; the tests run it against a small API on
your machine.

The work itself happens in the [`novitora` command](https://github.com/novitora/novitora-cli), which is built into that
file. A change to how files are found, sent or saved belongs there.

## Commits and releases

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/): `feat:` for a new feature,
`fix:` for a bug fix, `docs:`, `test:`, `chore:` and so on. A `feat` on `main` makes a minor version, a `fix` a patch.
Before anybody gets it, we build it once more on another machine and compare the files, so it comes out a while after the
merge. A breaking change stops the release: a new first number is decided by a person first.

What more there is to say about a release goes into `release-notes/<version>.md`. It becomes part of its notes.
