"""每账号独立 Mihomo 代理客户端池。

目标：同时在线/登录 N 个账号，就启动 N 个独立 verge-mihomo 进程，
每个进程从订阅节点池租用互不重复的出口节点，会话结束自动销毁释放租约。
复用主程序已有 ClashVpnManager.ensure_isolated / select_clash_pool_node，
不启动 TgeBrowser，业务请求仍由 curl_cffi 协议会话发出。
"""
from __future__ import annotations

import atexit
import hashlib
import importlib.util
import json
import os
import sys
import time
from pathlib import Path
from typing import Any

BRANCH_DIR = Path(__file__).resolve().parent
DEFAULT_CLASH_VPN_CANDIDATES = (
    Path(r"D:\pythonPj\task\usvisa_b2c_client\clash_vpn.py"),
    Path(r"D:\pythonPj\task\main\env_runtime\clash_vpn.py"),
    Path(r"D:\workspace\pythonProject\detail\italy\main\env_runtime\clash_vpn.py"),
)


class _StubBrowserClient:
    """占位：主程序 _environment_components() 要求返回三个符号，本分支不使用浏览器。"""


def load_clash_vpn() -> Any:
    """加载 ClashVpnManager 所在模块（优先 HELAN_ENVIRONMENT_SOURCE）。"""
    candidates = []
    source = os.getenv("HELAN_ENVIRONMENT_SOURCE", "").strip()
    if source:
        candidates.append(Path(source) / "clash_vpn.py")
    candidates.append(DEFAULT_CLASH_VPN_CANDIDATES[0])
    for fallback in DEFAULT_CLASH_VPN_CANDIDATES[1:]:
        if fallback.is_file():
            candidates.append(fallback)
    for path in candidates:
        if not path.is_file():
            continue
        spec = importlib.util.spec_from_file_location("helan_account_clash_vpn", str(path))
        if spec is None or spec.loader is None:
            continue
        module = importlib.util.module_from_spec(spec)
        sys.modules[spec.name] = module
        spec.loader.exec_module(module)
        # 主程序 _available_config_groups() 等处直接 from clash_vpn import ...
        sys.modules["clash_vpn"] = module
        import types
        sys.modules.setdefault(
            "fingerprint_browser",
            types.SimpleNamespace(TgeBrowserClient=_StubBrowserClient),
        )
        return module
    raise RuntimeError(f"找不到 clash_vpn.py（已查找: {', '.join(map(str, candidates))}）")


class AccountProxyPool:
    def __init__(self, main_module: Any, log_fn, *, enabled: bool = True) -> None:
        self.MAIN = main_module
        self.log = log_fn
        self.enabled = enabled
        self.cv = load_clash_vpn()
        # 让主程序现成的订阅发现 / 节点池游标 / 租约选择函数可直接复用
        main_module._environment_components = lambda: (
            self.cv.ClashVpnManager,
            self.cv.isolated_runtime_is_live,
            _StubBrowserClient,
        )
        self.runtime_dir = BRANCH_DIR / ".proxy-runtimes"
        self.runtime_dir.mkdir(parents=True, exist_ok=True)
        self.ttl = float(main_module.ACCOUNT_SESSION_TTL_SECONDS)
        # 登录失败过的代理节点短期拉黑，避免反复抽到同一坏节点
        self.bad_node_ttl = float(os.getenv("HELAN_QUERY_PROXY_BAD_NODE_TTL", "21600"))
        atexit.register(self.shutdown)

    @property
    def bad_node_file(self) -> Path:
        return self.runtime_dir / "bad_nodes.json"

    def _paths(self, email: str) -> tuple[Path, Path]:
        digest = hashlib.sha256(email.strip().casefold().encode("utf-8")).hexdigest()[:16]
        folder = self.runtime_dir / digest
        folder.mkdir(parents=True, exist_ok=True)
        return folder / "clash_runtime.json", folder / "vpn_state.json"

    def _email_of(self, runtime_file: Path) -> str:
        owner_file = runtime_file.parent / "owner.json"
        try:
            import json
            return str(json.loads(owner_file.read_text(encoding="utf-8")).get("email") or "").strip()
        except (OSError, ValueError):
            return ""

    def _is_live(self, runtime: Any, runtime_file: Path | None = None) -> bool:
        if not runtime or time.time() - float(runtime.created_at) >= self.ttl:
            return False
        return bool(self.cv.isolated_runtime_is_live(runtime))

    def _manager(self, subscription: Any) -> Any:
        cfg = self.MAIN.CONFIG
        return self.cv.ClashVpnManager(
            cfg.clash_controller,
            cfg.clash_secret,
            subscription.group,
            cfg.clash_mixed_proxy,
            timeout=cfg.request_timeout_seconds,
        )

    def _destroy(self, runtime_file: Path) -> None:
        runtime = self.cv.ClashVpnManager.load_runtime(runtime_file)
        if runtime:
            try:
                self.cv.ClashVpnManager.destroy_isolated(runtime, runtime_file)
            except Exception as exc:
                self.log("PROXY", f"独立代理销毁失败 {runtime_file.parent.name}: {type(exc).__name__}: {exc}")
        (runtime_file.parent / "owner.json").unlink(missing_ok=True)
        (runtime_file.parent / "vpn_state.json").unlink(missing_ok=True)
        import shutil
        shutil.rmtree(runtime_file.parent / "clash_runtime", ignore_errors=True)

    @staticmethod
    def _node_key(provider: str, node: str) -> str:
        return f"{provider}::{node}"

    def _bad_nodes(self) -> dict[str, dict[str, Any]]:
        """读取仍在有效期内的坏节点黑名单（跨进程持久化）。"""
        try:
            data = json.loads(self.bad_node_file.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            return {}
        if not isinstance(data, dict):
            return {}
        now = time.time()
        return {
            key: item for key, item in data.items()
            if isinstance(item, dict) and now - float(item.get("last_at") or 0) < self.bad_node_ttl
        }

    def _save_bad_nodes(self, data: dict[str, dict[str, Any]]) -> None:
        try:
            self.bad_node_file.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
        except OSError as exc:
            self.log("PROXY", f"坏节点黑名单写入失败: {type(exc).__name__}: {exc}")

    def _record_bad_node(self, provider: str, node: str, email: str, reason: str) -> None:
        key = self._node_key(str(provider or ""), str(node or ""))
        if key.strip("::"):
            bad = self._bad_nodes()
            prev = bad.get(key) or {}
            bad[key] = {
                "hits": int(prev.get("hits") or 0) + 1,
                "last_at": time.time(),
                "last_email": email,
                "reason": str(reason)[:200],
            }
            self._save_bad_nodes(bad)

    def mark_bad_node(self, email: str, reason: str = "") -> bool:
        """登录/查询失败时把当前节点拉黑并释放代理，返回是否确实处理了一个节点。"""
        if not self.enabled or not email:
            return False
        runtime_file, _ = self._paths(email)
        runtime = self.cv.ClashVpnManager.load_runtime(runtime_file)
        if not runtime:
            return False
        provider = str(getattr(runtime, "provider_name", "") or "")
        node = str(getattr(getattr(runtime, "assignment", None), "node", "") or "")
        self._record_bad_node(provider, node, email, reason)
        self._destroy(runtime_file)
        self.log(
            "PROXY",
            f"{email} 节点 {node or '?'} 登录/查询失败，已拉黑并释放代理"
            + (f"（{str(reason)[:120]}）" if reason else ""),
        )
        return True

    def _pick_node(self, runtime_file: Path) -> tuple[Any, str]:
        """从全订阅池按游标挑一个未被租用且不在黑名单的节点。"""
        cfg = self.MAIN.CONFIG
        candidates = self.MAIN.clash_pool_candidates()
        if not candidates:
            raise RuntimeError("Clash 全订阅池中没有可用叶子节点")
        leased, _ = self.cv.ClashVpnManager._active_leases(runtime_file, self.ttl)
        bad = self._bad_nodes()
        cursor = 0
        cursor_file = cfg.clash_pool_cursor_file
        signature = self.MAIN._clash_pool_signature(candidates)
        if cursor_file.is_file():
            try:
                state = json.loads(cursor_file.read_text(encoding="utf-8"))
                cursor = 0 if state.get("pool_signature") != signature else int(state.get("cursor", 0))
            except (OSError, ValueError, TypeError):
                cursor = 0
        for offset in range(len(candidates)):
            index = (cursor + offset) % len(candidates)
            subscription, _region, node = candidates[index]
            lease_key = f"{subscription.name}|{node}"
            if lease_key in leased:
                continue
            if self._node_key(str(subscription.name), str(node)) in bad:
                continue
            cursor_file.parent.mkdir(parents=True, exist_ok=True)
            cursor_file.write_text(json.dumps({
                "cursor": (index + 1) % len(candidates),
                "provider": subscription.name,
                "node": node,
                "candidate_count": len(candidates),
                "pool_signature": signature,
                "updated_at": time.time(),
            }, ensure_ascii=False, indent=2), encoding="utf-8")
            return subscription, node
        if bad:
            self._save_bad_nodes({})
            self.log("PROXY", "可用节点均在黑名单中，已重置黑名单重新选择")
            return self._pick_node(runtime_file)
        raise RuntimeError("Clash 全订阅池的节点当前均被其他账户占用")

    def ensure(self, email: str) -> str:
        """确保该账号拥有独占 Mihomo 客户端，返回其 proxy_url；留空表示直连。"""
        if not self.enabled or not email:
            return ""
        runtime_file, state_file = self._paths(email)
        existing = self.cv.ClashVpnManager.load_runtime(runtime_file)
        if self._is_live(existing, runtime_file):
            return existing.proxy_url
        if existing:
            self._destroy(runtime_file)
        cfg = self.MAIN.CONFIG
        runtime = None
        for attempt in range(3):
            subscription, preferred_node = self._pick_node(runtime_file)
            manager = self._manager(subscription)
            try:
                runtime = manager.ensure_isolated(
                    runtime_file,
                    state_file,
                    f"helan-qd:{email}",
                    self.ttl,
                    mihomo_executable=cfg.clash_mihomo_executable,
                    base_config=subscription.config,
                    provider_name=subscription.name,
                    preferred_node=preferred_node,
                )
                break
            except Exception as exc:
                self._record_bad_node(subscription.name, preferred_node, email, str(exc))
                self._destroy(runtime_file)
                self.log(
                    "PROXY",
                    f"{email} 节点 {preferred_node} 启动失败，已拉黑并换节点重试"
                    f"（{attempt + 1}/3：{str(exc)[:120]}）",
                )
                if attempt == 2:
                    raise
        (runtime_file.parent / "owner.json").write_text(
            json.dumps({"email": email}, ensure_ascii=False), encoding="utf-8",
        )
        self.log(
            "PROXY",
            f"{email} 独立代理客户端 {runtime.proxy_url}；"
            f"订阅={runtime.provider_name}；节点={runtime.assignment.node}",
        )
        return runtime.proxy_url

    def release(self, email: str) -> None:
        if not self.enabled or not email:
            return
        runtime_file, _ = self._paths(email)
        runtime = self.cv.ClashVpnManager.load_runtime(runtime_file)
        if runtime and self.cv._pid_alive(runtime.pid):
            self._destroy(runtime_file)
            self.log("PROXY", f"{email} 已释放独立代理 {runtime.proxy_url}")

    def sync(self, active_emails: list[str]) -> None:
        """按当前在线账号集合扩缩代理客户端：多余的销毁，缺失的补建。"""
        if not self.enabled:
            return
        wanted = {str(item).strip().casefold() for item in active_emails if item}
        for runtime_file in self.runtime_dir.glob("*/clash_runtime.json"):
            runtime = self.cv.ClashVpnManager.load_runtime(runtime_file)
            if not runtime:
                continue
            if not self._is_live(runtime, runtime_file):
                self._destroy(runtime_file)
                continue
            owner_email = self._email_of(runtime_file).casefold()
            if owner_email and owner_email not in wanted:
                self._destroy(runtime_file)
                self.log("PROXY", f"释放离线账号独立代理 {owner_email} ({runtime.proxy_url})")
            elif not owner_email:
                self._destroy(runtime_file)
        for email in sorted(wanted):
            self.ensure(email)

    def status(self) -> list[dict[str, Any]]:
        result = []
        for runtime_file in sorted(self.runtime_dir.glob("*/clash_runtime.json")):
            runtime = self.cv.ClashVpnManager.load_runtime(runtime_file)
            if not runtime:
                continue
            result.append({
                "email": self._email_of(runtime_file),
                "proxy_url": runtime.proxy_url,
                "provider": runtime.provider_name,
                "node": runtime.assignment.node,
                "exit_ip": runtime.assignment.exit_ip,
                "pid": runtime.pid,
                "live": self._is_live(runtime, runtime_file),
            })
        return result

    def shutdown(self) -> None:
        if not self.enabled:
            return
        for runtime_file in self.runtime_dir.glob("*/clash_runtime.json"):
            self._destroy(runtime_file)
