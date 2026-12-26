# Novitora Convert

> [!IMPORTANT]
> The beta preview of the Novitora API has ended. Calls answer 404 until the new version of the API opens, and that
> version will need a new API key. We are preparing a release of this action for it. The
> [API changelog](https://novitora.com/docs/api/changelog) says what has ended.

Convert files in a GitHub Actions workflow with the [Novitora API](https://novitora.com/docs/api): Word documents to
PDF, images to WebP, videos to MP3 and over 500 other conversions. The converted files land in a folder of the
workspace, ready for the next step to upload, commit or publish.

## Usage

Create an API key on your [Novitora API keys page](https://novitora.com/account/api-keys) and save it as a repository
secret named `NOVITORA_API_KEY`. Then:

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
        id: convert
        with:
          files: docs/*.docx
          to: pdf
          api-key: ${{ secrets.NOVITORA_API_KEY }}
      - uses: actions/upload-artifact@v7
        with:
          name: pdfs
          path: novitora-output/
```

Each file keeps its name with the new extension: `docs/guide.docx` becomes `novitora-output/guide.pdf`. The job
summary lists every file and its result.

### Options

Some conversions take options, such as a width for images or a bitrate for audio. List them with
`npx novitora formats --from png`, then pass them one per line:

```yaml
      - uses: novitora/novitora-convert-action@v1
        with:
          files: |
            images/*.png
            images/*.jpg
          to: webp
          output-dir: public/images
          options: |
            resizeWidth=1600
            stripMetadata=true
          api-key: ${{ secrets.NOVITORA_API_KEY }}
```

## Inputs

| Input         | Required | Default           |                                                                        |
| ------------- | -------- | ----------------- | ---------------------------------------------------------------------- |
| `files`       | yes      |                   | Files or glob patterns, one per line, such as `docs/*.docx`             |
| `to`          | yes      |                   | The format to convert to, such as `pdf`, `webp` or `mp3`               |
| `api-key`     | yes      |                   | Your API key, from a secret                                            |
| `output-dir`  | no       | `novitora-output` | Where the converted files go; files with the same names are replaced   |
| `from`        | no       |                   | The source format, for files whose names have no extension            |
| `options`     | no       |                   | Conversion options as `key=value`, one per line                        |
| `cli-version` | no       | the tested one    | The exact version of the [`novitora` CLI](https://www.npmjs.com/package/novitora) to run |

## Outputs

| Output  |                                                                                   |
| ------- | --------------------------------------------------------------------------------- |
| `paths` | The converted files' paths relative to the workspace, one per line               |
| `json`  | One entry per input: `input`, `output`, `status`, `fileId`, `requestId`, and `error` when it failed |

```yaml
      - run: echo "$PATHS"
        env:
          PATHS: ${{ steps.convert.outputs.paths }}
```

## When a file fails

The action converts every file it can, then fails the step if any file could not be converted, so a broken document
never passes silently. The log and the job summary name each failed file and the reason. It exits early, before
converting anything, when an input is wrong (no files match, an unknown option format, an empty key).

## Security

- Keep the key in a secret. The action masks it in the log, and it is sent only to `api.novitora.com`.
- Workflows triggered by pull requests from forks get no secrets, so the action cannot run there; that is GitHub's
  protection for your key.
- The action runs an exact version of the `novitora` CLI from npm, published with provenance from
  [novitora/novitora-cli](https://github.com/novitora/novitora-cli). It installs the CLI into a folder of its own
  outside your workspace, from `registry.npmjs.org` with install scripts off, so nothing in the repository being
  converted (its `node_modules` or `.npmrc`) changes which code runs with your key. To fix the action's own code
  too, pin it to a commit: `novitora/novitora-convert-action@<full commit SHA>`.
- Every conversion counts against the key's account, like any other API call.

## Versions

`@v1` follows the latest 1.x release. Breaking changes get a new major version.

## Support

Questions and bugs: [GitHub issues](https://github.com/novitora/novitora-convert-action/issues) or the [help page](https://novitora.com/docs/api/help).
Security reports: see [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE) — see [NOTICE](NOTICE) for ownership and licence boundary details.

Official Novitora client by Uptraff Ltd (MIT-licensed client software and documentation; Novitora API, service, and brand remain proprietary to Uptraff Ltd - https://novitora.com/terms).
