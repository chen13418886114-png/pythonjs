"""Delete only the persisted appointment-context cache for task ``us_3``.

The browser, proxy, login session, lifecycle, cooldowns and daily counters are
kept. The next date query will read the current website state and cache it.
"""

from __future__ import annotations

from pathlib import Path


TASK_ID = "us_3"
CACHE_FILENAME = "schedule_context.json"
TASK_ENVIRONMENT_DIR = Path(__file__).resolve().parent / "task_environments"


def main() -> int:
    if not TASK_ENVIRONMENT_DIR.is_dir():
        print(f"Task environment directory was not found: {TASK_ENVIRONMENT_DIR}")
        return 1

    environment_dirs = sorted(
        path
        for path in TASK_ENVIRONMENT_DIR.glob(f"{TASK_ID}-*")
        if path.is_dir()
    )
    if not environment_dirs:
        print(f"No environment directory exists for {TASK_ID}; nothing to delete.")
        return 0

    deleted: list[Path] = []
    for environment_dir in environment_dirs:
        cache_file = environment_dir / CACHE_FILENAME
        if not cache_file.is_file():
            continue
        cache_file.unlink()
        deleted.append(cache_file)

    if not deleted:
        print(f"No appointment-state cache exists for {TASK_ID}.")
        return 0

    print(f"Deleted {len(deleted)} appointment-state cache file(s) for {TASK_ID}:")
    for cache_file in deleted:
        print(f"- {cache_file}")
    print("The next date query will read the current website state and rebuild the cache.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
