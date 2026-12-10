# Contributing

Bug reports and pull requests are welcome. For anything larger than a fix, open an issue first so we can agree on
the approach.

## Working on the action

```sh
test/run.sh                      # the scripts against a mock API; fetches the pinned CLI from npm
actionlint && zizmor --persona=pedantic .
shellcheck scripts/*.sh test/run.sh
```

The conversion itself happens in the [`novitora` CLI](https://github.com/novitora/novitora-cli); a change to how files
are converted belongs there.

## Commits and releases

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/): `feat:` for a new feature,
`fix:` for a bug fix, `docs:`, `test:`, `chore:` and so on. Releases are made from `main` automatically and move the
`v1` tag.
