#!/usr/bin/env sh
set -eu

if [ "$#" -ne 1 ]; then
  echo "usage: $0 TARGET_COPY" >&2
  exit 64
fi

script_dir=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
baseline="$script_dir/helanFromInline.py.baseline"
target=$1

if [ ! -f "$baseline" ]; then
  echo "baseline missing: $baseline" >&2
  exit 66
fi
if [ ! -f "$target" ]; then
  echo "target copy missing: $target" >&2
  exit 66
fi

cp -- "$baseline" "$target"
echo "restored=$target"
sha256sum "$target"
