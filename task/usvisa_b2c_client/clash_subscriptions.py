"""Discovery of Clash Verge remote subscriptions (no hardcoded YAML paths)."""

from __future__ import annotations

import hashlib
import json
import os
import re
from pathlib import Path
from typing import Any

import yaml

from clash_vpn import ClashVpnManager

CLASH_VERGE_APPDATA_DIR = "io.github.clash-verge-rev.clash-verge-rev"
CLASH_VERGE_PROFILES_INDEX = "profiles.yaml"

# Clash Verge stores remote subscriptions as `type: remote` with a stable display
# name; when a subscription is refreshed, only its random `file` changes.
_SUBSCRIPTION_TYPE = {"remote", "subscription", "url"}
_QUOTED_SCALAR = re.compile(r"^(['\"])(.*)\1$")
_LIST_ITEM = re.compile(r"^\s*-\s+(.*?)\s*$")
_FIELD = re.compile(r"^\s+([A-Za-z_][A-Za-z0-9_-]*):\s*(.*?)\s*$")


def _clean_scalar(value: str) -> str:
    value = value.strip()
    match = _QUOTED_SCALAR.match(value)
    if match:
        return match.group(2).strip()
    return value


def _candidate_profile_indexes(base_config: str = "") -> list[Path]:
    """Return Clash Verge profiles.yaml candidates in priority order."""
    candidates: list[Path] = []
    if base_config:
        base = Path(base_config).expanduser()
        if base.parent.name.casefold() == "profiles":
            candidates.append(base.parent.parent / CLASH_VERGE_PROFILES_INDEX)
        elif base.name.casefold() == CLASH_VERGE_PROFILES_INDEX:
            candidates.append(base)
    override = os.getenv("CLASH_VERGE_PROFILES_YAML", "").strip()
    if override:
        candidates.append(Path(override).expanduser())
    appdata = os.environ.get("APPDATA", "").strip()
    if appdata:
        appdata = str(Path(appdata).resolve())
        candidates.append(
            Path(appdata) / CLASH_VERGE_APPDATA_DIR / CLASH_VERGE_PROFILES_INDEX
        )
    unique: list[Path] = []
    for candidate in candidates:
        if candidate not in unique:
            unique.append(candidate)
    return unique


def _parse_profile_index(index_path: Path) -> list[dict[str, Any]]:
    """Read `items:` from Clash Verge profiles.yaml without failing on odd quoting."""
    try:
        text = index_path.read_text(encoding="utf-8")
    except (OSError, UnicodeError):
        return []
    records: list[dict[str, Any]] = []
    current: dict[str, Any] | None = None
    in_items = False
    for line in text.splitlines():
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        if re.match(r"^items\s*:", line):
            in_items = True
            continue
        if not in_items:
            continue
        if re.match(r"^[A-Za-z_][A-Za-z0-9_-]*\s*:", line):
            break
        item_match = _LIST_ITEM.match(line)
        if item_match:
            if current:
                records.append(current)
            current = {}
            field_match = re.match(r"^([A-Za-z_][A-Za-z0-9_-]*):\s*(.*?)\s*$", item_match.group(1))
            if field_match:
                current[field_match.group(1)] = _clean_scalar(field_match.group(2))
            continue
        if current is None:
            continue
        field_match = _FIELD.match(line)
        if field_match:
            current[field_match.group(1)] = _clean_scalar(field_match.group(2))
    if current:
        records.append(current)
    return records


def _select_proxy_group(config_path: Path, subscription_name: str) -> str | None:
    """Pick the best selectable proxy group from a subscription YAML file."""
    try:
        data = yaml.safe_load(config_path.read_text(encoding="utf-8"))
    except (OSError, UnicodeError, yaml.YAMLError):
        return None
    if not isinstance(data, dict):
        return None
    groups = data.get("proxy-groups")
    if not isinstance(groups, list):
        return None
    select_groups: list[str] = []
    for group in groups:
        if not isinstance(group, dict) or group.get("type") != "select":
            continue
        name = group.get("name")
        if isinstance(name, str) and name.strip():
            select_groups.append(name.strip())
    if not select_groups:
        return None
    folded_name = subscription_name.casefold()
    for name in select_groups:
        if name.casefold() == folded_name:
            return name
    # Ignore generic top-level selectors that do not represent a subscription's
    # own provider group, e.g. "GLOBAL" or "Proxy".
    preferred = [
        name for name in select_groups
        if name.casefold() not in {"global", "proxy", "proxies", "select", "default"}
    ]
    for name in preferred:
        if "节点选择" in name or "代理" in name:
            return name
    return preferred[0] if preferred else select_groups[0]


def _config_digest(config_path: Path) -> str | None:
    try:
        return hashlib.sha256(config_path.read_bytes()).hexdigest()
    except OSError:
        return None


def _record_has_nodes(config_path: Path, group: str) -> bool:
    try:
        nodes = ClashVpnManager.available_config_nodes(str(config_path), group)
    except (OSError, UnicodeError, yaml.YAMLError, ValueError, KeyError):
        return False
    return any(nodes.values())


def discover_clash_subscriptions(
    base_config: str = "",
    profiles_yaml: str = "",
) -> list[dict[str, str]]:
    """Discover active Clash Verge remote subscriptions and their proxy groups.

    Returns dicts with `name`, `config`, `group` keys in profiles.yaml order.
    Local merge/script/rules-only profiles and entries without usable nodes are
    ignored. Set `CLASH_VERGE_PROFILES_YAML` to point at a specific index file.
    """
    candidates = _candidate_profile_indexes(base_config)
    if profiles_yaml:
        candidates.insert(0, Path(profiles_yaml).expanduser())
    profiles_dir = candidates[0].parent / "profiles" if candidates else None

    for index_path in candidates:
        if not index_path.is_file():
            continue
        records = _parse_profile_index(index_path)
        if not records:
            continue
        profiles_dir = index_path.parent / "profiles"
        discovered: list[dict[str, str]] = []
        seen_configs: dict[str, str] = {}
        for record in records:
            profile_type = str(record.get("type") or "").strip().casefold()
            if profile_type not in _SUBSCRIPTION_TYPE:
                continue
            name = str(record.get("name") or "").strip()
            file_name = str(record.get("file") or "").strip()
            if not name or name == "null" or not file_name:
                continue
            config_path = profiles_dir / file_name
            if not config_path.is_file():
                continue
            digest = _config_digest(config_path)
            if digest is not None and digest in seen_configs:
                print(json.dumps({
                    "status": "clash_subscription_duplicate_skipped",
                    "subscription": name,
                    "duplicate_of": seen_configs[digest],
                    "config": str(config_path),
                }, ensure_ascii=False), flush=True)
                continue
            group = _select_proxy_group(config_path, name)
            if not group or not _record_has_nodes(config_path, group):
                continue
            if digest is not None:
                seen_configs[digest] = name
            discovered.append({
                "name": name,
                "config": str(config_path),
                "group": group,
            })
        return discovered
    return []


if __name__ == "__main__":
    import json
    import sys

    print(json.dumps(
        discover_clash_subscriptions(profiles_yaml=sys.argv[1] if len(sys.argv) > 1 else ""),
        ensure_ascii=False,
        indent=2,
    ))
