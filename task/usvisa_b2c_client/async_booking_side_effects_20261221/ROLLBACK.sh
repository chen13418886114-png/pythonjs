#!/usr/bin/env sh
set -eu

if [ "$#" -ne 1 ]; then
    echo "usage: $0 TARGET_FILE" >&2
    exit 64
fi

script_dir=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
baseline="$script_dir/BASELINE_task_runner.py"
target=$1

if [ ! -f "$baseline" ]; then
    echo "baseline file not found: $baseline" >&2
    exit 66
fi

if [ ! -f "$target" ]; then
    echo "target file not found: $target" >&2
    exit 66
fi

cp "$baseline" "$target"
echo "restored: $target"
