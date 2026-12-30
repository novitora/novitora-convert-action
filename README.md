# Novitora Convert

Convert, compress, merge, split and edit files in a GitHub Actions workflow with the
[Novitora API](https://novitora.com/docs/api): Word documents to PDF, pictures to WebP, smaller PDFs, subtitles in
videos. The results land in a folder of the workspace, ready for the next step to upload, commit or publish.

## Usage

Make a key on your [API keys page](https://novitora.com/account/api-keys). It begins with `nvt_`. Save it as a
repository secret named `NOVITORA_API_KEY`. Then:

```yaml
name: Build the PDFs

on:
  push:
    branches: [main]
    paths: ["docs/**.docx"]

permissions:
  contents: read

jobs:
  pdf:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: novitora/novitora-convert-action@v1
        with:
          files: docs/**/*.docx
          to: pdf
          api-key: ${{ secrets.NOVITORA_API_KEY }}
      - uses: actions/upload-artifact@v7
        with:
          name: pdfs
          path: novitora-output/
```

A result keeps the name of its file, and the folders that the pattern found: `docs/2026/guide.docx` becomes
`novitora-output/2026/guide.pdf`. The page of the run has a table with every file, its result, the size before and after,
and the credits.

A line that begins with `!` takes files away, wherever it stands:

```yaml
- uses: novitora/novitora-convert-action@v1
  with:
    files: |
      docs/**/*.docx
      !docs/drafts
      !*-old.docx
    to: pdf
    api-key: ${{ secrets.NOVITORA_API_KEY }}
```

A file whose own name begins with `!` is written as `./!name.docx`.

### Every tool

`tool` names the tool, and `convert` runs when you leave it out. This makes pictures smaller:

```yaml
- uses: novitora/novitora-convert-action@v1
  with:
    tool: compress-image
    files: images/*.{png,jpg}
    options: |
      quality=70
      width=1600
    output-dir: public/images
    api-key: ${{ secrets.NOVITORA_API_KEY }}
```

`npx novitora tools` lists the tools, and `npx novitora tools compress-image` shows what one of them takes. A tool that
is newer than this action works too, by its name.

A tool with a second file takes it in `file-fields`, by the name of its field:

```yaml
- uses: novitora/novitora-convert-action@v1
  with:
    tool: add-subtitles
    files: https://novitora.com/samples/film.mp4
    file-fields: subtitles=captions/en.srt
    api-key: ${{ secrets.NOVITORA_API_KEY }}
```

Options can be JSON as well, for example when another step makes them:

```yaml
- uses: novitora/novitora-convert-action@v1
  with:
    tool: add-watermark
    files: docs/plan.pdf
    options: '{"text": "Draft, not for customers", "opacity": 0.2}'
    api-key: ${{ secrets.NOVITORA_API_KEY }}
```

A password comes from a secret, and GitHub hides it in the log: `options: password=${{ secrets.PDF_PASSWORD }}`.

## Only what has changed

With `cache: true` the results stay in [GitHub's cache](https://docs.github.com/actions/reference/workflows-and-actions/dependency-caching)
of the repository. The next run takes those of all unchanged files from there: without an upload, a wait or credits.

```yaml
- uses: novitora/novitora-convert-action@v1
  with:
    files: docs/**/*.docx
    to: pdf
    cache: true
    api-key: ${{ secrets.NOVITORA_API_KEY }}
```

- **Whoever can read the repository can read its cache.** In a public repository that is everybody, through a pull
  request. So leave it off when the results are more private than the repository.
- A file counts as unchanged when its bytes, its name, the tool and the options are the same. Every result is in
  `output-dir` afterwards, new or not. Links are read anew each time.
- Your API key seals the list of what is kept, so the action takes nothing that another job put there. With a new key it
  begins with an empty cache.
- A pull request finds the results of the branch that it goes to. What it adds itself, only its own later runs find.
- GitHub deletes what no run has used for 7 days, and the oldest when a repository has more than 10 GB. Then those files
  are converted again. Results of more than 5 GB in one step are not kept.
- When the cache cannot be reached, the action says so and converts everything. GitHub Enterprise Server has none that it
  can use.

## Inputs

| Input               | Default                    |                                                                                      |
| ------------------- | -------------------------- | ------------------------------------------------------------------------------------ |
| `api-key`           | needed                     | Your API key, from a secret                                                          |
| `tool`              | `convert`                  | The tool to run                                                                      |
| `files`             |                            | Files, patterns, folders or `https://` links, one on each line. `!` takes files away |
| `to`                |                            | The format to make, such as `pdf`, `webp` or `mp3`. `convert` needs it               |
| `from`              |                            | The format of the files, when their names do not say it                              |
| `options`           |                            | Options of the tool: `name=value` on each line, or a JSON object                     |
| `file-fields`       |                            | Files for other fields of the tool, one on each line, such as `subtitles=film.srt`   |
| `together`          | `false`                    | `true` makes one job with all the files, such as one PDF of many pictures            |
| `each`              | `false`                    | `true` saves every file that a job makes on its own, not as one ZIP                  |
| `again`             | `false`                    | `true` does the same work once more, and it costs again                              |
| `cache`             | `false`                    | `true` converts only [what has changed](#only-what-has-changed)                      |
| `if-no-files-found` | `error`                    | When a line of `files` finds nothing: `error`, `warn` or `ignore`                    |
| `without-key`       | `fail`                     | `skip` keeps a run without a key green, and converts nothing                         |
| `output-dir`        | `novitora-output`          | The folder for the results. Files of the same name are replaced                      |
| `base-url`          | `https://api.novitora.com` | The address of the API. The key and the files go there                               |

## Outputs

| Output      |                                                                              |
| ----------- | ---------------------------------------------------------------------------- |
| `paths`     | The paths of the results from the workspace, one on each line                |
| `json`      | A list with an entry for each job, see below                                 |
| `json-file` | The path of a file with the same list. A variable holds only 128 KB on Linux |

An entry has the `inputs` of the job, its `job_id`, `status`, `outputs`, `data`, `credits`, `warnings`, `input_bytes`,
`output_bytes`, `from_record` (true when it came from the cache) and `error`.

Some tools find facts and make no file. They stand in `data`, and only there, because others can read the log:

```yaml
- uses: novitora/novitora-convert-action@v1
  id: facts
  with:
    tool: file-info
    files: docs/plan.pdf
    api-key: ${{ secrets.NOVITORA_API_KEY }}
- run: echo "It has $PAGES pages."
  env:
    PAGES: ${{ fromJSON(steps.facts.outputs.json)[0].data.page_count }}
```

## When a file fails

The action works on every file it can, then fails the step, so a broken document never passes in silence. The page of
the run says which file it was and why, with a red mark at each of the first nine and one that counts the rest. A yellow
mark tells what you may want to look at in a result, such as a missing font. When the key, the credits or an option is
wrong, the files that are left are not sent.

A wrong input is told before anything is sent. So is a pattern that finds nothing, also when another one does, because it
may be misspelt. One pattern can stand for several endings, as `*.{png,jpg}` does. When there may be no files, set
`if-no-files-found: warn` or `ignore`.

## What it costs

Every job takes credits from the account of the key. The same work is not paid twice:

- When you run a workflow again within 24 hours, jobs that are done or running are picked up. A step waits for a job for
  two hours at most, and the job goes on.
- With [`cache: true`](#only-what-has-changed), only files that have changed are converted.
- When you keep the results in the repository, as with `public/images` above, only files that have changed are made
  again. This holds for 90 days after a file was made.

A link is read anew in each run, so it costs again. So does every file with `again: true`, which makes all results anew.

## Security

- Keep the key in a secret. The action hides it in the log. It is sent only to the address in `base-url`, whatever other
  steps leave in the environment. An address with `http://` sends the key and the files unencrypted: that is for a test,
  or for your own network.
- A workflow for a pull request from a fork gets no secrets, and one from Dependabot only those that you saved for it. So
  nothing can be converted there. That is how GitHub protects your key. The step fails and says so, or stays green with
  `without-key: skip`.
- Folders and patterns leave out hidden files, `node_modules` and symbolic links, because a pull request can bring a link
  to any file of the runner. A file that you name is taken, also when it is a link.
- `pull_request_target`, `issue_comment` and `workflow_run` run with your secrets, also for a stranger's pull request.
  When such a workflow checks out that pull request, everything in it is theirs. There the action follows no link that
  leads out of the workspace, also not for a file that you name or for `output-dir`. Give no text of theirs, such as a
  title or a branch, to `options` or `files`: a line of it could be `webhook_url=` or a file that you did not mean.
- The action installs nothing while it runs. All its code is in this repository, in `dist/index.mjs`, together with the
  [`novitora`](https://github.com/novitora/novitora-cli) command that it is built on, and our checks build that file
  again and compare. So a commit pins all of it: `novitora/novitora-convert-action@<full commit SHA>`.

A runner of your own has to be version 2.327.1 or later; see [Where it runs](#where-it-runs).

## What a request tells us

The action calls Novitora only while the step runs. With a request it says:

- **Who asks:** the action, the command and the library in it and their versions, the version of Node.js, the system and
  the processor, as in
  `User-Agent: novitora-action/v1 novitora-cli/1.7.0 novitora-node/1.9.0 (Node.js/24.4.0; linux x64)`, and from the
  second try on which one it is, in `Novitora-Attempt`.
- **How the calls before it ended, in the same step:** for a start, an upload, a wait or a download, and for any other
  call without an answer, whether it went well, was refused, ran out of time, broke off, came damaged or was stopped,
  after how many milliseconds, and the id of our answer. It stands in one header:
  `Novitora-Last-Call: start;end=ok;ms=412;id=req_5tK2vN8qLwYb, download;end=broken;ms=5310`.

So we see when a version fails for its users, also where the request did not reach us. No file name, address, text, key,
repository or workflow is in it. It goes to the API alone, not to the addresses of uploads and results. To switch the
second part off, give the step `env: { NOVITORA_TELEMETRY: 0 }`.

## Versions

`@v1` follows the latest 1.x release. What breaks a workflow gets a new first number.

## Where it runs

<!-- places -->

Tested on Linux, macOS and Windows, and inside of a container.

<!-- /places -->

## Support

Questions and bugs: [GitHub issues](https://github.com/novitora/novitora-convert-action/issues) or the
[help page](https://novitora.com/docs/api/help). Security reports: see [SECURITY.md](SECURITY.md).

How we test, release and support our packages: [how we test](https://novitora.com/docs/api/how-we-test).

## License

[MIT](LICENSE) — see [NOTICE](NOTICE) for ownership and licence boundary details, and
[dist/licenses.txt](dist/licenses.txt) for the packages inside the action.

Official Novitora client by Uptraff Ltd (MIT-licensed client software and documentation; Novitora API, service, and brand remain proprietary to Uptraff Ltd - https://novitora.com/terms).
