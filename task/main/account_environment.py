"""每账户独占一套 Mihomo 进程与 TgeBrowser 指纹环境的生命周期管理。

一个在线账户 = 一个独立 verge-mihomo 进程 + 一个独立指纹浏览器环境 + 一个 CDP 端口。
业务请求与浏览器共用该账户的 runtime.proxy_url，保证出口 IP 一致。
"""

from __future__ import annotations

import fnmatch
from collections import deque
import hashlib
import json
import re
import shutil
import socket
import threading
import time
import urllib.request
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any

import yaml

from env_runtime.clash_vpn import (
    NODE_REGION_LABELS,
    _usable_node,
    ClashVpnManager,
    isolated_runtime_is_live,
)
from env_runtime.fingerprint_browser import TgeBrowserClient
from main_config import MainConfig, get_config

_CLASH_POOL_LOCK = threading.RLock()
_CLASH_SUBSCRIPTIONS_CACHE: tuple[ClashSubscription, ...] = ()
_CLASH_SUBSCRIPTIONS_REFRESHED_AT = 0.0
# 消耗式节点池：每次取节点即 popleft 排除，池空后重新拉取订阅重建
_CLASH_NODE_POOL: deque[tuple[ClashSubscription, str, str]] = deque()
_CLASH_NODE_POOL_SIGNATURE = ""

_ACCOUNT_LOCKS: dict[str, threading.RLock] = {}
_ACCOUNT_LOCKS_GUARD = threading.Lock()
_ACCOUNT_ENVIRONMENTS: dict[str, AccountEnvironment] = {}
_ACCOUNT_COOLDOWNS: dict[str, float] = {}
_FAILED_NODES: dict[str, float] = {}
_FAILED_NODE_TTLS: dict[str, float] = {}
_FAILED_NODE_TTL_SECONDS = 600.0
_PROXY_DEAD_NODE_TTL_SECONDS = 180.0
_GLOBAL_LOCK = threading.RLock()
_NEXT_CDP_PORT = 0


@dataclass(frozen=True)
class ClashSubscription:
    """自动发现的 Clash 订阅及其代理组。"""

    name: str
    config: str
    group: str


@dataclass
class AccountEnvironment:
    """单个账户独占的 Mihomo 进程、TgeBrowser 环境与身份信息。"""

    owner_key: str
    proxy_url: str
    debug_port: int
    cdp_endpoint: str
    profile_dir: Path
    generation: int = 1
    environment_dir: Path | None = None
    browser_state_file: Path | None = None
    clash_runtime_file: Path | None = None
    vpn_state_file: Path | None = None
    created_at: float = field(default_factory=time.time)
    browser_headers: dict[str, str] = field(default_factory=dict)

    @property
    def proxies(self) -> dict[str, str]:
        """可直接传给 curl_cffi / requests 的代理字典。"""
        return {"http": self.proxy_url, "https": self.proxy_url}


def _log(owner_key: str, tag: str, message: str) -> None:
    safe_key = re.sub(r"[^A-Za-z0-9_.-]+", "_", owner_key)[:60]
    print(f"[ENV {tag}] {safe_key}: {message}", flush=True)


def _account_lock(owner_key: str) -> threading.RLock:
    key = owner_key.casefold()
    with _ACCOUNT_LOCKS_GUARD:
        lock = _ACCOUNT_LOCKS.get(key)
        if lock is None:
            lock = threading.RLock()
            _ACCOUNT_LOCKS[key] = lock
        return lock


def _browser_client(config: MainConfig) -> TgeBrowserClient:
    return TgeBrowserClient(
        config.tgebrowser_api_url,
        config.tgebrowser_token,
        timeout=60,
    )


def _vpn_manager(config: MainConfig, group: str = "") -> ClashVpnManager:
    return ClashVpnManager(
        config.clash_controller,
        config.clash_secret,
        group or config.clash_proxy_group,
        config.clash_mixed_proxy,
        timeout=40,
    )


# ---------------------------------------------------------------------------
# Clash Verge 订阅自动发现（与参考项目一致）
# ---------------------------------------------------------------------------
def _clean_profile_value(value: str) -> str:
    value = value.strip()
    if len(value) >= 2 and value[0] == value[-1] and value[0] in {"'", '"'}:
        return value[1:-1]
    return value


def _profile_records(index_path: Path) -> list[dict[str, str]]:
    if not index_path.is_file():
        return []
    records: list[dict[str, str]] = []
    current: dict[str, str] | None = None
    try:
        lines = index_path.read_text(encoding="utf-8").splitlines()
    except OSError:
        return []
    for line in lines:
        uid_match = re.match(r"^\s*-\s+uid:\s*(.*?)\s*$", line)
        if uid_match:
            if current:
                records.append(current)
            current = {"uid": _clean_profile_value(uid_match.group(1))}
            continue
        if current is None:
            continue
        field_match = re.match(r"^\s+(name|file):\s*(.*?)\s*$", line)
        if field_match:
            current[field_match.group(1)] = _clean_profile_value(field_match.group(2))
    if current:
        records.append(current)
    return records


def _available_config_groups(config_path: Path) -> list[tuple[str, dict[str, list[str]]]]:
    try:
        config = yaml.safe_load(config_path.read_text(encoding="utf-8")) or {}
    except (OSError, UnicodeError, yaml.YAMLError):
        return []
    if not isinstance(config, dict):
        return []
    proxies = {
        str(item.get("name")): item
        for item in (config.get("proxies") or [])
        if isinstance(item, dict) and item.get("name")
    }
    groups: list[tuple[str, dict[str, list[str]]]] = []
    seen: set[str] = set()
    for item in config.get("proxy-groups") or []:
        if not isinstance(item, dict):
            continue
        name = str(item.get("name") or "").strip()
        if not name or name in seen:
            continue
        seen.add(name)
        regions: dict[str, list[str]] = {}
        for raw_node in item.get("proxies") or []:
            node = str(raw_node).strip()
            if not _usable_node(node, proxies.get(node)):
                continue
            region = next((label for label in NODE_REGION_LABELS if label in node), "其他")
            regions.setdefault(region, []).append(node)
        if regions:
            groups.append((name, regions))
    return groups


def _minimal_groups_covering_all_nodes(
    groups: list[tuple[str, dict[str, list[str]]]],
) -> list[tuple[str, dict[str, list[str]]]]:
    all_nodes = {
        node
        for _name, regions in groups
        for nodes in regions.values()
        for node in nodes
    }
    remaining = set(all_nodes)
    chosen: list[tuple[str, dict[str, list[str]]]] = []
    while remaining:
        best = max(
            groups,
            key=lambda item: len(
                remaining.intersection(
                    node for nodes in item[1].values() for node in nodes
                )
            ),
        )
        gains = remaining.intersection(
            node for nodes in best[1].values() for node in nodes
        )
        if not gains:
            break
        chosen.append(best)
        remaining.difference_update(gains)
    return chosen


def _subscription_is_excluded(name: str, uid: str, file_name: str, patterns: tuple[str, ...]) -> bool:
    if not patterns:
        return False
    candidates = {
        value.strip().casefold()
        for value in (name, uid, file_name)
        if value and value.strip() and value.strip().casefold() not in {"null", "none"}
    }
    for pattern in patterns:
        if any(fnmatch.fnmatchcase(candidate, pattern) for candidate in candidates):
            return True
        if not any(char in pattern for char in "*?["):
            if any(pattern in candidate for candidate in candidates):
                return True
    return False


def discover_clash_subscriptions(config: MainConfig) -> tuple[ClashSubscription, ...]:
    subscriptions: list[ClashSubscription] = []
    seen: set[Path] = set()
    used_names: set[str] = set()
    if config.clash_auto_discover_subscriptions:
        index_path = config.clash_profiles_index.resolve()
        for record in _profile_records(index_path):
            file_name = str(record.get("file") or "").strip()
            if not file_name:
                continue
            candidate = (index_path.parent / "profiles" / file_name).resolve()
            base_name = str(record.get("name") or record.get("uid") or candidate.stem).strip()
            uid = str(record.get("uid") or candidate.stem).strip()
            if _subscription_is_excluded(base_name, uid, file_name, config.clash_excluded_subscriptions):
                continue
            if not candidate.is_file() or candidate in seen:
                continue
            try:
                groups = _available_config_groups(candidate)
            except Exception as exc:
                _log(base_name, "CLASH", f"订阅读取失败，已跳过：{exc}")
                continue
            seen.add(candidate)
            for group_name, _regions in _minimal_groups_covering_all_nodes(groups):
                provider_name = base_name
                if provider_name.casefold() in used_names:
                    provider_name = f"{base_name}#{group_name}"
                if provider_name.casefold() in used_names:
                    provider_name = f"{base_name}#{uid[:8]}@{group_name}"
                suffix = 2
                while provider_name.casefold() in used_names:
                    provider_name = f"{base_name}#{suffix}"
                    suffix += 1
                used_names.add(provider_name.casefold())
                subscriptions.append(ClashSubscription(
                    name=provider_name,
                    config=str(candidate),
                    group=group_name,
                ))
    fallback = Path(config.clash_base_config).expanduser().resolve()
    if fallback.is_file() and fallback not in seen:
        try:
            fallback_groups = _available_config_groups(fallback)
        except Exception:
            fallback_groups = []
        for group_name, _regions in _minimal_groups_covering_all_nodes(fallback_groups) or [
            (config.clash_proxy_group, {})
        ]:
            provider_name = "默认配置"
            suffix = 2
            while provider_name.casefold() in used_names:
                provider_name = f"默认配置#{suffix}"
                suffix += 1
            used_names.add(provider_name.casefold())
            subscriptions.append(ClashSubscription(
                name=provider_name,
                config=str(fallback),
                group=group_name,
            ))
    if not subscriptions:
        raise RuntimeError(f"没有发现可用 Clash 订阅：{config.clash_profiles_index}")
    return tuple(subscriptions)


def refresh_clash_subscriptions(config: MainConfig, force: bool = False) -> tuple[ClashSubscription, ...]:
    global _CLASH_SUBSCRIPTIONS_CACHE, _CLASH_SUBSCRIPTIONS_REFRESHED_AT
    if not config.clash_auto_discover_subscriptions:
        return _CLASH_SUBSCRIPTIONS_CACHE
    now = time.monotonic()
    with _CLASH_POOL_LOCK:
        if (
            not force
            and _CLASH_SUBSCRIPTIONS_CACHE
            and now - _CLASH_SUBSCRIPTIONS_REFRESHED_AT < config.clash_subscriptions_refresh_seconds
        ):
            return _CLASH_SUBSCRIPTIONS_CACHE
        updated = discover_clash_subscriptions(config)
        _CLASH_SUBSCRIPTIONS_CACHE = updated
        _CLASH_SUBSCRIPTIONS_REFRESHED_AT = now
        # 订阅列表实际刷新后，旧的消耗式节点池作废，下次取节点时重新拉取
        _CLASH_NODE_POOL.clear()
        _log("SERVER", "CLASH", f"已加载 {len(updated)} 个订阅代理组")
        return updated


def _clash_pool_signature(
    candidates: list[tuple[ClashSubscription, str, str]],
) -> str:
    digest = hashlib.sha256()
    for subscription, region, node in candidates:
        digest.update(f"{subscription.name}\0{subscription.group}\0{region}\0{node}\n".encode("utf-8"))
    return digest.hexdigest()


def clash_pool_candidates(config: MainConfig) -> list[tuple[ClashSubscription, str, str]]:
    subscriptions = _CLASH_SUBSCRIPTIONS_CACHE or discover_clash_subscriptions(config)
    provider_nodes: list[list[tuple[ClashSubscription, str, str]]] = []
    seen_nodes: set[tuple[str, str]] = set()
    maximum = 0
    for subscription in subscriptions:
        try:
            regions = ClashVpnManager.available_config_nodes(
                subscription.config, subscription.group
            )
        except Exception as exc:
            _log(subscription.name, "CLASH", f"订阅读取失败，已跳过：{exc}")
            continue
        config_key = str(Path(subscription.config).expanduser().resolve())
        flattened: list[tuple[ClashSubscription, str, str]] = []
        for region, nodes in regions.items():
            for node in nodes:
                node_key = (config_key, node)
                if node_key in seen_nodes:
                    continue
                seen_nodes.add(node_key)
                flattened.append((subscription, region, node))
        provider_nodes.append(flattened)
        maximum = max(maximum, len(flattened))
    result: list[tuple[ClashSubscription, str, str]] = []
    for node_index in range(maximum):
        for nodes in provider_nodes:
            if node_index < len(nodes):
                result.append(nodes[node_index])
    return result


def _refill_clash_node_pool(config: MainConfig, force: bool = False) -> int:
    """重新拉取订阅，重建消耗式节点池（仅在池空或订阅刷新时调用）。"""
    global _CLASH_NODE_POOL_SIGNATURE
    refresh_clash_subscriptions(config, force=force)
    candidates = clash_pool_candidates(config)
    _CLASH_NODE_POOL.clear()
    _CLASH_NODE_POOL.extend(candidates)
    _CLASH_NODE_POOL_SIGNATURE = _clash_pool_signature(candidates)
    _log("SERVER", "CLASH", f"节点池已重新拉取：{len(candidates)} 个节点"
         + ("（订阅强制刷新）" if force else ""))
    return len(candidates)


def select_clash_pool_node(runtime_file: Path, config: MainConfig) -> tuple[ClashSubscription, str]:
    """从消耗式节点池取一个未被租用的节点：取出即排除出池，池空则重拉订阅重建。"""
    with _CLASH_POOL_LOCK:
        leased, _exit_ips = ClashVpnManager._active_leases(
            runtime_file, config.account_session_ttl_seconds
        )
        now = time.time()
        for key in list(_FAILED_NODES):
            ttl = _FAILED_NODE_TTLS.get(key, _FAILED_NODE_TTL_SECONDS)
            if now - _FAILED_NODES[key] >= ttl:
                _FAILED_NODES.pop(key, None)
                _FAILED_NODE_TTLS.pop(key, None)
        # 最多允许重建一次池：避免全部节点都被占用或拉黑时无限重拉
        for round_index in range(2):
            if not _CLASH_NODE_POOL:
                if _refill_clash_node_pool(config, force=(round_index > 0)) == 0:
                    raise RuntimeError("Clash 全订阅池中没有可用叶子节点")
            remaining = len(_CLASH_NODE_POOL)
            for _ in range(remaining):
                subscription, _region, node = _CLASH_NODE_POOL.popleft()
                lease_key = ClashVpnManager.lease_key(subscription.name, node)
                if lease_key in leased or lease_key in _FAILED_NODES:
                    continue
                cursor_file = config.clash_pool_cursor_file
                try:
                    cursor_file.parent.mkdir(parents=True, exist_ok=True)
                    cursor_file.write_text(json.dumps({
                        "provider": subscription.name,
                        "node": node,
                        "remaining": len(_CLASH_NODE_POOL),
                        "pool_size": remaining,
                        "pool_signature": _CLASH_NODE_POOL_SIGNATURE,
                        "updated_at": time.time(),
                    }, ensure_ascii=False, indent=2), encoding="utf-8")
                except OSError:
                    pass
                _log("SERVER", "CLASH",
                     f"从节点池取出：{subscription.name} / {node}，池剩余={len(_CLASH_NODE_POOL)}")
                return subscription, node
    raise RuntimeError("Clash 全订阅池的节点当前均被其他账户占用")


# ---------------------------------------------------------------------------
# 账户环境生命周期
# ---------------------------------------------------------------------------
def _allocate_cdp_port(config: MainConfig) -> int:
    global _NEXT_CDP_PORT
    if _NEXT_CDP_PORT < config.cdp_port_base:
        _NEXT_CDP_PORT = config.cdp_port_base
    with _GLOBAL_LOCK:
        while True:
            port = _NEXT_CDP_PORT
            _NEXT_CDP_PORT += 1
            with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as probe:
                probe.settimeout(0.2)
                if probe.connect_ex(("127.0.0.1", port)) != 0:
                    return port


def _environment_paths(owner_key: str, generation: int, config: MainConfig) -> dict[str, Path]:
    digest = hashlib.sha256(owner_key.casefold().encode("utf-8")).hexdigest()[:16]
    root = config.task_environment_dir / f"{digest}-generation-{generation}"
    return {
        "root": root,
        "browser": root / "browser_state.json",
        "clash": root / "clash_runtime.json",
        "vpn": root / "vpn_state.json",
    }


def _cdp_ready(debug_port: int, timeout: float = 2.0) -> bool:
    try:
        with urllib.request.urlopen(
            f"http://127.0.0.1:{debug_port}/json/version", timeout=timeout
        ) as response:
            return response.status == 200
    except Exception:
        return False


def _environment_is_live(env: AccountEnvironment, config: MainConfig) -> bool:
    if time.time() - env.created_at >= config.account_session_ttl_seconds:
        return False
    if not _cdp_ready(env.debug_port):
        return False
    if env.clash_runtime_file is None:
        return False
    runtime = ClashVpnManager.load_runtime(env.clash_runtime_file)
    return runtime is not None and isolated_runtime_is_live(runtime)


def _destroy_environment_files(env: AccountEnvironment, config: MainConfig) -> None:
    browser_ok = True
    try:
        if env.browser_state_file is not None:
            _browser_client(config).destroy_persistent(env.browser_state_file)
    except Exception as exc:
        browser_ok = False
        _log(env.owner_key, "CLEANUP", f"浏览器清理异常：{exc}")
    try:
        if env.clash_runtime_file is not None:
            runtime = ClashVpnManager.load_runtime(env.clash_runtime_file)
            if runtime is not None:
                ClashVpnManager.destroy_isolated(runtime, env.clash_runtime_file)
    except Exception as exc:
        _log(env.owner_key, "CLEANUP", f"Mihomo 清理异常：{exc}")
    root = env.environment_dir or env.profile_dir
    if root is None:
        return
    # 浏览器删除失败时保留 browser_state.json：下轮清扫可凭 envId 重试删除，
    # 否则状态文件被一起删掉，TgeBrowser 里的环境记录和缓存将永远成为孤儿。
    if not browser_ok and env.browser_state_file is not None and env.browser_state_file.is_file():
        _log(env.owner_key, "CLEANUP", "浏览器删除失败，保留状态文件等待清扫重试")
        return
    shutil.rmtree(root, ignore_errors=True)


def _create_managed_environment(
    owner_key: str, generation: int, config: MainConfig
) -> AccountEnvironment:
    if not config.tgebrowser_token:
        raise RuntimeError("TGEBROWSER_TOKEN is required; configure it in main_config.json or .env")
    refresh_clash_subscriptions(config)
    paths = _environment_paths(owner_key, generation, config)
    paths["root"].mkdir(parents=True, exist_ok=True)
    runtime = None
    last_error: Exception | None = None
    attempts = max(1, config.network_rotation_attempts)
    for attempt in range(attempts):
        try:
            subscription, preferred_node = select_clash_pool_node(paths["clash"], config)
        except RuntimeError as exc:
            if "均被" in str(exc) and _FAILED_NODES:
                with _CLASH_POOL_LOCK:
                    _FAILED_NODES.clear()
                    _FAILED_NODE_TTLS.clear()
                continue
            raise
        vpn = _vpn_manager(config, subscription.group)
        try:
            runtime = vpn.ensure_isolated(
                paths["clash"],
                paths["vpn"],
                f"main:{owner_key}",
                config.account_session_ttl_seconds,
                rotate=generation > 1,
                mihomo_executable=config.clash_mihomo_executable,
                base_config=subscription.config,
                provider_name=subscription.name,
                preferred_node=preferred_node,
            )
            _log(
                owner_key,
                "CLASH",
                f"订阅={subscription.name}, 代理组={subscription.group}, "
                f"节点={runtime.assignment.node}, 出口={runtime.assignment.exit_ip}, "
                f"proxy={runtime.proxy_url}",
            )
            break
        except Exception as exc:
            last_error = exc
            with _CLASH_POOL_LOCK:
                bad_key = ClashVpnManager.lease_key(subscription.name, preferred_node)
                _FAILED_NODES[bad_key] = time.time()
                _FAILED_NODE_TTLS[bad_key] = _PROXY_DEAD_NODE_TTL_SECONDS
            _log(
                owner_key,
                "CLASH",
                f"节点 {preferred_node} 不可用，轮换下一个 "
                f"({attempt + 1}/{attempts})：{type(exc).__name__}: {exc}",
            )
            shutil.rmtree(paths["root"], ignore_errors=True)
    if runtime is None:
        shutil.rmtree(paths["root"], ignore_errors=True)
        raise RuntimeError(
            f"连续 {attempts} 个节点均不可用：{last_error}"
        ) from last_error
    browser_client = _browser_client(config)
    try:
        browser = browser_client.ensure_persistent(
            paths["browser"],
            re.sub(r"[^A-Za-z0-9_.-]+", "_", owner_key)[:80],
            runtime.proxy_url,
            config.browser_start_url,
            config.account_session_ttl_seconds,
            fingerprint=config.browser_fingerprint,
        )
    except Exception:
        try:
            browser_client.destroy_persistent(paths["browser"])
        except Exception:
            pass
        try:
            live = ClashVpnManager.load_runtime(paths["clash"])
            if live is not None:
                ClashVpnManager.destroy_isolated(live, paths["clash"])
        except Exception:
            pass
        shutil.rmtree(paths["root"], ignore_errors=True)
        raise
    env = AccountEnvironment(
        owner_key=owner_key,
        proxy_url=runtime.proxy_url,
        debug_port=browser.debug_port,
        cdp_endpoint=browser.cdp_endpoint,
        profile_dir=paths["root"],
        generation=generation,
        environment_dir=paths["root"],
        browser_state_file=paths["browser"],
        clash_runtime_file=paths["clash"],
        vpn_state_file=paths["vpn"],
        created_at=min(time.time(), browser.created_at or time.time()),
    )
    _log(owner_key, "BROWSER", f"env_id={browser.env_id}, cdp_port={browser.debug_port}")
    return env


def acquire_account_environment(
    owner_key: str,
    force_new: bool = False,
    config: MainConfig | None = None,
) -> AccountEnvironment:
    """获取账户独占环境；同账户在 TTL 内复用，force_new 时销毁并轮换节点。"""
    config = config or get_config()
    with _account_lock(owner_key):
        current = _ACCOUNT_ENVIRONMENTS.get(owner_key.casefold())
        if current is not None and not force_new:
            if _environment_is_live(current, config):
                return current
            _log(owner_key, "ENV", "环境已过期，重新建立")
            _destroy_environment_files(current, config)
            _ACCOUNT_ENVIRONMENTS.pop(owner_key.casefold(), None)
            current = None
        elif current is not None and force_new:
            _destroy_environment_files(current, config)
            _ACCOUNT_ENVIRONMENTS.pop(owner_key.casefold(), None)
            current = None
        generation = (current.generation + 1) if current is not None else 1
        env = _create_managed_environment(owner_key, generation, config)
        _ACCOUNT_ENVIRONMENTS[owner_key.casefold()] = env
        return env


def discard_account_environment(
    owner_key: str,
    reason: str = "",
    config: MainConfig | None = None,
    cooldown: bool = True,
) -> None:
    """失败时销毁账户环境并可选进入冷却，下一次执行强制新建。"""
    config = config or get_config()
    with _account_lock(owner_key):
        env = _ACCOUNT_ENVIRONMENTS.pop(owner_key.casefold(), None)
        if env is not None:
            try:
                _destroy_environment_files(env, config)
                _log(owner_key, "ENV", f"失败环境已销毁；reason={reason}")
            except Exception as exc:
                _log(owner_key, "ENV", f"失败环境清理异常：{exc}")
        if cooldown and config.account_cooldown_seconds > 0:
            _ACCOUNT_COOLDOWNS[owner_key.casefold()] = time.time() + config.account_cooldown_seconds


def mark_account_exit_bad(
    owner_key: str,
    reason: str = "proxy_connection_closed",
    config: MainConfig | None = None,
    ttl_seconds: float | None = None,
) -> str:
    """拉黑账户当前出口节点并销毁环境，使下一次 acquire 强制换节点/出口 IP。

    不会给账户加冷却；ttl_seconds 控制该节点在节点池中的禁用时长。
    """
    config = config or get_config()
    ttl = _FAILED_NODE_TTL_SECONDS if ttl_seconds is None else max(1.0, float(ttl_seconds))
    banned_key = ""
    with _account_lock(owner_key):
        env = _ACCOUNT_ENVIRONMENTS.get(owner_key.casefold())
        if env is not None and env.clash_runtime_file and env.clash_runtime_file.is_file():
            try:
                runtime = json.loads(env.clash_runtime_file.read_text(encoding="utf-8"))
                provider = str(runtime.get("provider_name") or "")
                node = str((runtime.get("assignment") or {}).get("node") or "")
                exit_ip = str((runtime.get("assignment") or {}).get("exit_ip") or "")
                if provider and node:
                    banned_key = ClashVpnManager.lease_key(provider, node)
                    with _CLASH_POOL_LOCK:
                        _FAILED_NODES[banned_key] = time.time()
                        _FAILED_NODE_TTLS[banned_key] = ttl
                    _log(
                        owner_key,
                        "CLASH",
                        f"出口不可用，拉黑节点 {banned_key} (exit={exit_ip}) "
                        f"{ttl:.0f}s；reason={reason}",
                    )
            except (OSError, ValueError, TypeError, json.JSONDecodeError):
                pass
    discard_account_environment(owner_key, reason, config, cooldown=False)
    return banned_key


def mark_account_exit_banned(
    owner_key: str,
    reason: str = "vfs_403201",
    config: MainConfig | None = None,
) -> str:
    """VFS 403201 出口限流：拉黑节点 600s 并销毁环境（兼容旧调用）。"""
    return mark_account_exit_bad(
        owner_key, reason, config, ttl_seconds=_FAILED_NODE_TTL_SECONDS
    )


def release_all_environments(config: MainConfig | None = None) -> None:
    """进程退出时关闭全部账户的浏览器与 Mihomo 进程。"""
    config = config or get_config()
    with _GLOBAL_LOCK:
        for key in list(_ACCOUNT_ENVIRONMENTS):
            discard_account_environment(key, "shutdown", config, cooldown=False)


def _tracked_browser_identity() -> tuple[set[int], set[str]]:
    """从本地 state 文件收集在册账户的 envId / profileId，不依赖 TgeBrowser API。"""
    env_ids: set[int] = set()
    profile_ids: set[str] = set()
    for env in list(_ACCOUNT_ENVIRONMENTS.values()):
        if env.browser_state_file is None:
            continue
        state = TgeBrowserClient.load_state(env.browser_state_file)
        if state is None:
            continue
        try:
            if int(state.env_id or 0) > 0:
                env_ids.add(int(state.env_id))
        except (TypeError, ValueError):
            pass
        if state.profile_id:
            profile_ids.add(str(state.profile_id).strip().casefold())
    return env_ids, profile_ids


def cleanup_expired_environments(config: MainConfig | None = None) -> dict[str, int]:
    """清理过期账户环境、TgeBrowser 孤儿环境、孤儿目录与残留浏览器缓存。"""
    config = config or get_config()
    ttl = max(1.0, float(config.account_session_ttl_seconds))
    now = time.time()
    result = {
        "tracked": 0, "orphan_envs": 0, "orphan_dirs": 0,
        "cache_dirs": 0, "failed_envs": 0,
    }
    client = _browser_client(config)

    # 1) 在册但超过 TTL 的环境（_environment_is_live 超 TTL 必为 False，不必再判活）
    for owner_key, env in list(_ACCOUNT_ENVIRONMENTS.items()):
        if now - env.created_at < ttl:
            continue
        discard_account_environment(owner_key, "ttl_expired", config, cooldown=False)
        result["tracked"] += 1

    # 2) TgeBrowser 数据库里已无人认领的 main-* 环境（删除失败后的永久孤儿）
    keep_env_ids, keep_profile_ids = _tracked_browser_identity()
    try:
        env_result = client.cleanup_orphaned_environments(
            keep_env_ids=keep_env_ids, min_age_seconds=ttl
        )
        result["orphan_envs"] = int(env_result.get("deleted_count") or 0)
        result["failed_envs"] = int(env_result.get("failed_count") or 0)
    except Exception as exc:
        _log("sweeper", "CLEANUP", f"孤儿环境清扫异常：{exc}")

    # 3) 本地孤儿目录：有 state 且不在册的立即重试销毁，无 state 的按 TTL 兜底
    keep_env_ids, keep_profile_ids = _tracked_browser_identity()
    root = config.task_environment_dir
    if root.is_dir():
        for env_dir in list(root.iterdir()):
            if not env_dir.is_dir():
                continue
            state_file = env_dir / "browser_state.json"
            has_state = state_file.is_file()
            created_at = None
            browser_name = ""
            state_identity = TgeBrowserClient.load_state(state_file) if has_state else None
            if has_state:
                try:
                    state = json.loads(state_file.read_text(encoding="utf-8"))
                    created_at = float(state.get("created_at") or 0) or None
                    browser_name = str(state.get("browser_name") or "")
                except (OSError, ValueError, TypeError, json.JSONDecodeError):
                    pass
            mtime = env_dir.stat().st_mtime
            age = now - (created_at or mtime)
            try:
                state_env_id = int(state_identity.env_id or 0) if state_identity is not None else 0
            except (TypeError, ValueError):
                state_env_id = 0
            if state_env_id in keep_env_ids and state_env_id > 0:
                continue
            if has_state and age < 60:  # 刚写完 state、可能还在登记入册，留一分钟
                continue
            if not has_state and age < ttl:
                continue
            owner_key = ""
            if browser_name.startswith("main-"):
                owner_key = browser_name[5:].rsplit("-", 1)[0]
            env = AccountEnvironment(
                owner_key=owner_key or env_dir.name,
                proxy_url="",
                debug_port=0,
                cdp_endpoint="",
                profile_dir=env_dir,
                environment_dir=env_dir,
                browser_state_file=state_file if has_state else None,
                clash_runtime_file=env_dir / "clash_runtime.json" if (env_dir / "clash_runtime.json").is_file() else None,
                vpn_state_file=env_dir / "vpn_state.json" if (env_dir / "vpn_state.json").is_file() else None,
                created_at=created_at or mtime,
            )
            _destroy_environment_files(env, config)
            result["orphan_dirs"] += 1

    # 4) 孤儿缓存：API 不可用时用本地在册 profile 兜底，仍可清理
    try:
        cache_result = client.cleanup_orphaned_cache(
            min_age_seconds=ttl, fallback_active_profile_ids=keep_profile_ids
        )
        result["cache_dirs"] = int(cache_result.get("deleted_count") or 0)
    except Exception as exc:
        _log("sweeper", "CLEANUP", f"孤儿缓存清理异常：{exc}")
    return result


def account_cooldown_remaining(owner_key: str) -> float:
    until = _ACCOUNT_COOLDOWNS.get(owner_key.casefold(), 0.0)
    return max(0.0, until - time.time())


def set_account_cooldown(owner_key: str, seconds: float, reason: str = "") -> None:
    if seconds > 0:
        _ACCOUNT_COOLDOWNS[owner_key.casefold()] = time.time() + seconds
        if reason:
            _log(owner_key, "COOLDOWN", f"冷却 {seconds:.0f}s；reason={reason}")


def update_account_browser_identity(owner_key: str, headers: dict[str, str]) -> None:
    """记录从真实浏览器抓到的 UA/sec-ch-ua，供业务请求对齐指纹。"""
    env = _ACCOUNT_ENVIRONMENTS.get(owner_key.casefold())
    if env is not None:
        env.browser_headers.update(headers)


def get_account_browser_headers(owner_key: str) -> dict[str, str]:
    env = _ACCOUNT_ENVIRONMENTS.get(owner_key.casefold())
    return dict(env.browser_headers) if env is not None else {}


def account_proxy(owner_key: str, config: MainConfig | None = None) -> dict[str, str]:
    """取得该账户独立 Mihomo 的代理字典（不创建浏览器）。"""
    env = acquire_account_environment(owner_key, config=config)
    return env.proxies


def attach_browser_page(owner_key: str, config: MainConfig | None = None):
    """通过 CDP 连接该账户已启动的 TgeBrowser 环境，不启动新浏览器。"""
    from DrissionPage import ChromiumPage

    config = config or get_config()
    env = acquire_account_environment(owner_key, config=config)
    if not _cdp_ready(env.debug_port):
        raise RuntimeError(f"账户 {owner_key} 的 CDP 端口不可用：{env.debug_port}")
    return ChromiumPage(addr_or_opts=f"127.0.0.1:{env.debug_port}")


def self_test(owner_key: str = "main-env-selftest") -> dict[str, Any]:
    """创建并销毁一套账户环境，验证 Mihomo + TgeBrowser 隔离链路。"""
    config = get_config()
    acquire_account_environment(owner_key, force_new=True, config=config)
    env = _ACCOUNT_ENVIRONMENTS[owner_key.casefold()]
    result = {
        "owner_key": owner_key,
        "proxy_url": env.proxy_url,
        "debug_port": env.debug_port,
        "cdp_ready": _cdp_ready(env.debug_port),
        "runtime_live": _environment_is_live(env, config),
        "generation": env.generation,
    }
    discard_account_environment(owner_key, "self_test", config, cooldown=False)
    return result
