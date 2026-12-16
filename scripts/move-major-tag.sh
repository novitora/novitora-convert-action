#!/usr/bin/env bash
# SPDX-License-Identifier: MIT
# Copyright (c) 2026 Uptraff Ltd (Novitora). Licensed under the MIT License (see LICENSE).
# MIT applies to this client software and its associated documentation only; the Novitora service, API, and brand remain proprietary to Uptraff Ltd (https://novitora.com/terms).
# Usage: GITHUB_TOKEN=... GITHUB_REPOSITORY=owner/repo scripts/move-major-tag.sh <version>
# Run by semantic-release (.releaserc.json) once v<version> is tagged and pushed: points the major tag,
# such as v1, at the same commit, creating it the first time, so workflows that use `@v1` get the release.
set -euo pipefail
version="${1:?usage: move-major-tag.sh <version>}"
: "${GITHUB_REPOSITORY:?}"
[[ "$version" =~ ^([0-9]+)\.[0-9]+\.[0-9]+$ ]] || { echo "move-major-tag: $version is not x.y.z" >&2; exit 1; }
major="v${BASH_REMATCH[1]}"
repo="repos/$GITHUB_REPOSITORY"
read -r type sha < <(gh api "$repo/git/ref/tags/v$version" --jq '"\(.object.type) \(.object.sha)"')
if [[ "$type" == "tag" ]]; then
  sha="$(gh api "$repo/git/tags/$sha" --jq .object.sha)"
fi
if gh api "$repo/git/ref/tags/$major" > /dev/null 2>&1; then
  gh api -X PATCH "$repo/git/refs/tags/$major" -f sha="$sha" -F force=true > /dev/null
else
  gh api -X POST "$repo/git/refs" -f ref="refs/tags/$major" -f sha="$sha" > /dev/null
fi
[[ "$(gh api "$repo/git/ref/tags/$major" --jq .object.sha)" == "$sha" ]] || { echo "move-major-tag: $major did not move" >&2; exit 1; }
echo "move-major-tag: $major now points at v$version ($sha)"
