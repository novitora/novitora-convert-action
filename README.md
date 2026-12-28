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
`novitora-output/2026/guide.pdf`. The page of the run has a table with every file and its result.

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

## Inputs

| Input         | Default                    |                                                                                    |
| ------------- | -------------------------- | ---------------------------------------------------------------------------------- |
| `api-key`     | needed                     | Your API key, from a secret                                                        |
| `tool`        | `convert`                  | The tool to run                                                                    |
| `files`       |                            | Files, patterns, folders or `https://` links, one on each line                     |
| `to`          |                            | The format to make, such as `pdf`, `webp` or `mp3`. `convert` needs it             |
| `from`        |                            | The format of the files, when their names do not say it                            |
| `options`     |                            | Options of the tool: `name=value` on each line, or a JSON object                   |
| `file-fields` |                            | Files for other fields of the tool, one on each line, such as `subtitles=film.srt` |
| `together`    | `false`                    | `true` makes one job with all the files, such as one PDF of many pictures          |
| `each`        | `false`                    | `true` saves every file that a job makes on its own, not as one ZIP                |
| `again`       | `false`                    | `true` does the same work once more, and it costs again                            |
| `output-dir`  | `novitora-output`          | The folder for the results. Files of the same name are replaced                    |
| `base-url`    | `https://api.novitora.com` | The address of the API. The key and the files go there                             |

## Outputs

| Output  |                                                                                                          |
| ------- | -------------------------------------------------------------------------------------------------------- |
| `paths` | The paths of the results from the workspace, one on each line                                            |
| `json`  | A list: for each job its `inputs`, `job_id`, `status`, `outputs`, `data`, `credits`, `warnings`, `error` |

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
the run says which file it was and why. When the key, the credits or an option is wrong, the files that are left are not
sent.

A wrong input is told before anything is sent. So is a pattern that finds nothing, also when another one does, because it
may be misspelt. One pattern can stand for several endings, as `*.{png,jpg}` does. When there may be no files, skip the
step with `if: hashFiles('docs/**/*.docx') != ''`.

## What it costs

Every job takes credits from the account of the key. The same work is not paid twice:

- When you run a workflow again within 24 hours, jobs that are done or running are picked up.
- When you keep the results in the repository, as with `public/images` above, only files that have changed are made
  again. This holds for 90 days after a file was made.

A link is read anew in each run, so it costs again. So does every file with `again: true`, which makes all results anew.

## Security

- Keep the key in a secret. The action hides it in the log. It is sent only to the address in `base-url`, whatever other
  steps leave in the environment. An address with `http://` sends the key and the files unencrypted: that is for a test,
  or for your own network.
- A workflow for a pull request from a fork gets no secrets, so the action cannot run there. That is how GitHub protects
  your key.
- Folders and patterns leave out hidden files, `node_modules` and symbolic links, because a pull request can bring a link
  to any file of the runner. A file that you name is always taken.
- The action installs nothing while it runs. All its code is in this repository, in `dist/index.mjs`, together with the
  [`novitora`](https://github.com/novitora/novitora-cli) command that it is built on, and our checks build that file
  again and compare. So a commit pins all of it: `novitora/novitora-convert-action@<full commit SHA>`.

It runs on Linux, macOS and Windows. A runner of your own has to be version 2.327.1 or later.

## From 1.0

That release speaks our old API, which is gone.

| In 1.0                                | Since 1.1                                                                     |
| ------------------------------------- | ----------------------------------------------------------------------------- |
| `resizeWidth=1600` in `options`       | `width=1600`; `npx novitora tools convert --to webp` lists the names          |
| `cli-version`                         | Gone: the action brings its own command                                       |
| All results in one folder             | The folders that a pattern found are kept, as in `novitora-output/2026/a.pdf` |
| `input`, `output`, `fileId` in `json` | `inputs`, `outputs`, `job_id`; the whole list stands above                    |

You need a key that begins with `nvt_`. Make one on your [API keys page](https://novitora.com/account/api-keys).

## Versions

`@v1` follows the latest 1.x release. From 1.1 on, what breaks a workflow gets a new first number.

## Support

Questions and bugs: [GitHub issues](https://github.com/novitora/novitora-convert-action/issues) or the
[help page](https://novitora.com/docs/api/help). Security reports: see [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE) — see [NOTICE](NOTICE) for ownership and licence boundary details, and
[dist/licenses.txt](dist/licenses.txt) for the packages inside the action.

Official Novitora client by Uptraff Ltd (MIT-licensed client software and documentation; Novitora API, service, and brand remain proprietary to Uptraff Ltd - https://novitora.com/terms).
