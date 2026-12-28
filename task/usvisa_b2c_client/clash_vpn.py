"""Manage task-bound Clash VPN assignments."""

from __future__ import annotations

import hashlib
import json
import os
import shutil
import socket
import subprocess
import threading
import time
import uuid
from dataclasses import asdict, dataclass
from pathlib import Path
from urllib.parse import quote, unquote, urlsplit

import requests
import yaml

_LEASE_LOCK = threading.RLock()
_RESERVED_NODES: set[str] = set()
SUYING_DNS_SERVERS = ["223.5.5.5", "119.29.29.29"]

# 节点识别规则：只把能够直接承担流量的叶子节点纳入账户分配池。
NON_LEAF_PROXY_TYPES = {"Selector", "URLTest", "Fallback", "LoadBalance", "Compatible"}

# Normalize the region labels here because older copies of this file contained
# mojibake literals.  These values are also used to classify every configured
# country, including nodes outside the common US/JP/SG/HK set.
NODE_REGION_LABELS = (
    "印度尼西亚", "吉尔吉斯斯坦", "阿塞拜疆", "澳大利亚", "马来西亚",
    "罗马尼亚", "新加坡", "菲律宾", "柬埔寨", "加拿大", "奥地利",
    "摩洛哥", "乌克兰", "土耳其", "墨西哥", "俄罗斯", "西班牙",
    "阿联酋", "意大利", "美国", "日本", "韩国", "香港", "台湾", "泰国",
    "越南", "印度", "德国", "法国", "英国", "瑞典", "挪威", "沙特",
    "波兰", "南非", "埃及", "多哥", "捷克", "伊拉克", "巴西", "智利",
)
NON_NODE_NAME_MARKERS = (
    "剩余流量", "流量剩余", "套餐到期", "到期时间", "国内访问", "访问地址",
    "距离下次重置", "重置剩余", "网址", "官网", "邮箱", "客服", "订阅地址",
    "更新订阅", "公告", "使用说明",
    "traffic", "expire", "expiry", "website", "email", "support", "subscription",
)


def _usable_node(name: str, detail: dict | None) -> bool:
    """Reject selectors and subscription metadata disguised as proxy entries."""
    label = name.strip()
    if not label or label in {"DIRECT", "REJECT"} or not isinstance(detail, dict):
        return False
    if detail.get("type") in NON_LEAF_PROXY_TYPES:
        return False
    folded = label.casefold()
    return not any(marker.casefold() in folded for marker in NON_NODE_NAME_MARKERS)


def _apply_provider_dns_override(
    config: dict,
    provider_name: str,
    group_name: str,
) -> None:
    """Keep Suying node hostnames on stable direct DNS resolvers."""

    if "\u901f\u9e70" not in f"{provider_name} {group_name}":
        return
    dns = config.setdefault("dns", {})
    if not isinstance(dns, dict):
        dns = {}
        config["dns"] = dns
    dns["enable"] = True
    dns["default-nameserver"] = list(SUYING_DNS_SERVERS)
    dns["proxy-server-nameserver"] = list(SUYING_DNS_SERVERS)
    dns["nameserver"] = [
        *SUYING_DNS_SERVERS,
        "https://dns.alidns.com/dns-query",
        "https://doh.pub/dns-query",
    ]
    dns.pop("fallback", None)
    dns.pop("fallback-filter", None)


def _exit_info_through(proxy_url: str, timeout: float) -> dict[str, str]:
    """Resolve the exit address through several independent JSON endpoints."""
    proxies = {"http": proxy_url, "https": proxy_url}
    endpoints = (
        ("https://ipinfo.io/json", ("ip", "city", "country")),
        ("https://ifconfig.co/json", ("ip", "city", "country_iso")),
        ("https://api.ipify.org?format=json", ("ip", "", "")),
        ("https://api64.ipify.org?format=json", ("ip", "", "")),
    )
    errors: list[str] = []
    for url, fields in endpoints:
        try:
            response = requests.get(url, proxies=proxies, timeout=timeout)
            response.raise_for_status()
            payload = response.json()
            exit_ip = str(payload.get(fields[0]) or "").strip()
            if not exit_ip:
                raise ValueError("response did not contain an IP address")
            return {
                "exit_ip": exit_ip,
                "exit_city": str(payload.get(fields[1]) or "") if fields[1] else "",
                "exit_country": str(payload.get(fields[2]) or "") if fields[2] else "",
            }
        except (requests.RequestException, ValueError, TypeError) as exc:
            errors.append(f"{url}: {type(exc).__name__}: {exc}")
    message = "Exit IP detection failed: " + " | ".join(errors)
    # 部分境外节点无法访问 ipinfo.io/ifconfig.co/ipify.org 等检测站点，
    # 不应因此导致整个独立代理环境创建失败（节点租约去重仍然生效）。
    if os.getenv("CLASH_EXIT_IP_REQUIRED", "").strip().lower() in ("1", "true", "yes"):
        raise requests.ConnectionError(message)
    return {"exit_ip": "", "exit_city": "", "exit_country": "", "exit_ip_error": message}

@dataclass(frozen=True)
class VpnAssignment:
    '''描述某个账户当前占用的订阅节点及其公网出口信息。'''

    region: str
    node: str
    exit_ip: str = ""
    exit_city: str = ""
    exit_country: str = ""


@dataclass(frozen=True)
class IsolatedClashRuntime:
    """One account's dedicated Mihomo process and local proxy endpoint."""

    assignment: VpnAssignment
    proxy_url: str
    controller: str
    secret: str
    pid: int
    created_at: float
    upstream_proxy_url: str = ""
    proxy_group: str = ""
    provider_name: str = ""
    config_path: str = ""


def _reserve_port() -> int:
    '''向操作系统申请一个当前可用的本地 TCP 端口。'''

    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        sock.bind(("127.0.0.1", 0))
        return int(sock.getsockname()[1])


def _pid_alive(pid: int) -> bool:
    '''检查 Mihomo 子进程是否仍然存在。'''

    if pid <= 0:
        return False
    try:
        os.kill(pid, 0)
        return True
    except (OSError, SystemError):
        return False


def isolated_runtime_is_live(
    runtime: IsolatedClashRuntime,
    timeout: float = 1.0,
) -> bool:
    """Return whether the isolated Mihomo process and its local proxy port are live."""
    if not _pid_alive(runtime.pid):
        return False
    parsed = urlsplit(runtime.proxy_url)
    if not parsed.hostname or not parsed.port:
        return False
    try:
        with socket.create_connection((parsed.hostname, parsed.port), timeout=timeout):
            return True
    except OSError:
        return False


class ClashVpnManager:
    '''管理 Clash/Mihomo 节点选择、独立进程和账户级节点租约。'''

    def __init__(self, controller: str, secret: str, group: str, mixed_proxy: str, timeout: float = 40) -> None:
        '''保存控制器地址、认证信息、代理组和请求超时配置。'''

        self.controller = controller.rstrip("/")
        self.group = group
        self.mixed_proxy = mixed_proxy
        self.timeout = timeout
        self.headers = {"Authorization": f"Bearer {secret}"} if secret else {}

    def _get(self, path: str) -> dict:
        '''调用 Clash 控制器的只读接口并返回 JSON 对象。'''

        response = requests.get(f"{self.controller}{path}", headers=self.headers, timeout=self.timeout)
        response.raise_for_status()
        return response.json()

    def available_nodes(self) -> dict[str, list[str]]:
        '''读取当前代理组中在线且可直接使用的节点，并按地区归类。'''

        payload = self._get("/proxies")
        proxies = payload.get("proxies", {})
        group = proxies.get(self.group, {})
        result: dict[str, list[str]] = {}
        for raw_node in group.get("all", []):
            node = str(raw_node)
            node_label = node.strip()
            detail = proxies.get(node, {})
            if not _usable_node(node_label, detail):
                continue
            if detail.get("alive") is False:
                continue
            region = next((label for label in NODE_REGION_LABELS if label in node_label), "其他")
            result.setdefault(region, []).append(node)
        return result

    @staticmethod
    def available_config_nodes(base_config: str, group_name: str) -> dict[str, list[str]]:
        """Read leaf nodes directly from one subscription YAML file."""
        config = yaml.safe_load(Path(base_config).read_text(encoding="utf-8")) or {}
        proxies = {
            str(item.get("name")): item
            for item in (config.get("proxies") or [])
            if isinstance(item, dict) and item.get("name")
        }
        group = next(
            (
                item for item in (config.get("proxy-groups") or [])
                if isinstance(item, dict) and str(item.get("name")) == group_name
            ),
            None,
        )
        if group is None:
            raise RuntimeError(f"Proxy group {group_name!r} is absent from {base_config}")
        result: dict[str, list[str]] = {}
        for raw_node in group.get("proxies") or []:
            node = str(raw_node).strip()
            detail = proxies.get(node)
            if not _usable_node(node, detail):
                continue
            region = next((label for label in NODE_REGION_LABELS if label in node), "其他")
            result.setdefault(region, []).append(node)
        return result

    @staticmethod
    def lease_key(provider_name: str, node: str) -> str:
        '''生成跨订阅唯一的节点租约键，防止两个账户共享同一节点。'''

        return f"{provider_name}|{node}"

    def switch(self, node: str) -> None:
        '''要求控制器把当前代理组切换到指定叶子节点。'''

        response = requests.put(
            f"{self.controller}/proxies/{quote(self.group, safe='')}",
            headers={**self.headers, "Content-Type": "application/json"},
            json={"name": node}, timeout=self.timeout,
        )
        response.raise_for_status()

    def exit_info(self) -> dict[str, str]:
        '''通过当前本地代理探测公网出口 IP、城市和国家。'''

        return _exit_info_through(self.mixed_proxy, self.timeout)

    def assign(self, state_file: Path, task_key: str, rotate: bool = False) -> VpnAssignment:
        '''为账户选择或轮换节点，并把最终分配结果持久化。'''

        nodes = self.available_nodes()
        candidates = [(region, node) for region, region_nodes in nodes.items() for node in region_nodes]
        if not candidates:
            raise RuntimeError(f"Clash group has no active leaf proxy: {self.group}")
        saved = self.load(state_file)
        saved_index = next((index for index, item in enumerate(candidates) if item[1] == (saved.node if saved else None)), None)
        if saved_index is not None and not rotate:
            region, node = candidates[saved_index]
        else:
            if saved_index is not None:
                candidate_index = saved_index + (1 if rotate else 0)
            else:
                digest = hashlib.sha256(task_key.encode("utf-8")).digest()
                candidate_index = int.from_bytes(digest[:4], "big")
            region, node = candidates[candidate_index % len(candidates)]
        self.switch(node)
        # Give Clash time to establish the newly selected outbound route.
        time.sleep(2)
        assignment = VpnAssignment(region=region, node=node, **self.exit_info())
        state_file.parent.mkdir(parents=True, exist_ok=True)
        state_file.write_text(json.dumps(asdict(assignment), ensure_ascii=False, indent=2), encoding="utf-8")
        return assignment

    def _choose_node(
        self,
        state_file: Path,
        task_key: str,
        rotate: bool,
        excluded_nodes: set[str] | None = None,
        *,
        provider_name: str = "",
        preferred_node: str = "",
        base_config: str = "",
    ) -> tuple[str, str]:
        """Choose a stable region/node without changing the shared Clash instance."""
        nodes = (
            self.available_config_nodes(base_config, self.group)
            if base_config else self.available_nodes()
        )
        saved = self.load(state_file)
        excluded = excluded_nodes or set()
        candidates = [
            (region, node)
            for region, region_nodes in nodes.items()
            for node in region_nodes
            if self.lease_key(provider_name, node) not in excluded
        ]
        if not candidates:
            raise RuntimeError(f"Clash group has no unleased active leaf proxy: {self.group}")
        preferred_index = next(
            (index for index, item in enumerate(candidates) if item[1] == preferred_node),
            None,
        )
        if preferred_index is not None:
            return candidates[preferred_index]
        saved_index = next((index for index, item in enumerate(candidates) if item[1] == (saved.node if saved else None)), None)
        if saved_index is not None and not rotate:
            return candidates[saved_index]
        if saved_index is not None:
            start_index = saved_index + 1
        else:
            digest = hashlib.sha256(task_key.encode("utf-8")).digest()
            start_index = int.from_bytes(digest[:4], "big")
        return candidates[start_index % len(candidates)]

    @staticmethod
    def _active_leases(runtime_file: Path, ttl: float) -> tuple[set[str], set[str]]:
        """Collect nodes and exit IPs owned by other live account runtimes."""
        nodes: set[str] = set(_RESERVED_NODES)
        exit_ips: set[str] = set()
        root = runtime_file.parent.parent
        for candidate in root.glob("*/clash_runtime.json"):
            if candidate == runtime_file:
                continue
            runtime = ClashVpnManager.load_runtime(candidate)
            if not runtime or time.time() - runtime.created_at >= ttl or not _pid_alive(runtime.pid):
                continue
            nodes.add(ClashVpnManager.lease_key(runtime.provider_name, runtime.assignment.node))
            if runtime.assignment.exit_ip:
                exit_ips.add(runtime.assignment.exit_ip)
        return nodes, exit_ips

    def ensure_isolated(
        self,
        runtime_file: Path,
        state_file: Path,
        task_key: str,
        ttl: float,
        *,
        rotate: bool = False,
        mihomo_executable: str,
        base_config: str,
        upstream_proxy_url: str = "",
        provider_name: str = "",
        preferred_node: str = "",
    ) -> IsolatedClashRuntime:
        """Reuse or create a dedicated Mihomo process for one account lifecycle."""
        existing = self.load_runtime(runtime_file)
        if (
            existing
            and not rotate
            and time.time() - existing.created_at < ttl
            and _pid_alive(existing.pid)
            and existing.upstream_proxy_url == upstream_proxy_url
            and existing.proxy_group == self.group
            and existing.provider_name == provider_name
            and Path(existing.config_path or base_config).resolve() == Path(base_config).resolve()
        ):
            try:
                response = requests.get(
                    f"{existing.controller}/version",
                    headers={"Authorization": f"Bearer {existing.secret}"},
                    timeout=4,
                )
                if response.status_code == 200:
                    return existing
            except requests.RequestException:
                pass
        if existing:
            self.destroy_isolated(existing, runtime_file)

        with _LEASE_LOCK:
            leased_nodes, leased_exit_ips = self._active_leases(runtime_file, ttl)
            region, node = self._choose_node(
                state_file,
                task_key,
                rotate,
                leased_nodes,
                provider_name=provider_name,
                preferred_node=preferred_node,
                base_config=base_config,
            )
            _RESERVED_NODES.add(self.lease_key(provider_name, node))
        mixed_port, controller_port = _reserve_port(), _reserve_port()
        secret = uuid.uuid4().hex
        runtime_dir = runtime_file.parent / "clash_runtime"
        runtime_dir.mkdir(parents=True, exist_ok=True)
        config_path = runtime_dir / "config.yaml"
        base_config_path = Path(base_config)
        config = yaml.safe_load(base_config_path.read_text(encoding="utf-8"))
        _apply_provider_dns_override(config, provider_name, self.group)
        for resource_name in ("Country.mmdb", "ASN.mmdb", "geoip.dat", "geosite.dat"):
            source = base_config_path.parent / resource_name
            target = runtime_dir / resource_name
            if source.exists() and not target.exists():
                shutil.copy2(source, target)
        config["mixed-port"] = mixed_port
        config["external-controller"] = f"127.0.0.1:{controller_port}"
        config["secret"] = secret
        config["allow-lan"] = False
        # A dedicated account instance needs one deterministic outbound route.
        # Replacing subscription-specific GEOIP rules also avoids startup-time
        # geodata downloads when a standalone profile is loaded directly.
        config["mode"] = "rule"
        config["rules"] = [f"MATCH,{self.group}"]
        if isinstance(config.get("dns"), dict):
            fallback_filter = config["dns"].get("fallback-filter")
            if isinstance(fallback_filter, dict):
                fallback_filter["geoip"] = False
                fallback_filter.pop("geosite", None)
        if isinstance(config.get("tun"), dict):
            config["tun"]["enable"] = False
        if upstream_proxy_url:
            parsed = urlsplit(upstream_proxy_url)
            if parsed.scheme not in {"http", "https", "socks5"}:
                raise ValueError(f"Unsupported upstream proxy protocol: {parsed.scheme!r}")
            if not parsed.hostname or not parsed.port:
                raise ValueError("Upstream proxy URL must contain host and port")
            upstream = {
                "name": "USVISA-TGEBROWSER-UPSTREAM",
                "type": "http" if parsed.scheme == "https" else parsed.scheme,
                "server": parsed.hostname,
                "port": parsed.port,
                "dialer-proxy": node,
            }
            if parsed.username:
                upstream["username"] = unquote(parsed.username)
            if parsed.password:
                upstream["password"] = unquote(parsed.password)
            config.setdefault("proxies", []).append(upstream)
            # The upstream proxy connection itself is dialed through the selected
            # VPN node; all browser and HTTP traffic then uses the same chain.
            config["mode"] = "rule"
            config["rules"] = ["MATCH,USVISA-TGEBROWSER-UPSTREAM"]
        config_path.write_text(
            yaml.safe_dump(config, allow_unicode=True, sort_keys=False),
            encoding="utf-8",
        )
        creation_flags = getattr(subprocess, "CREATE_NO_WINDOW", 0)
        try:
            process = subprocess.Popen(
                [mihomo_executable, "-d", str(runtime_dir), "-f", str(config_path)],
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
                creationflags=creation_flags,
            )
        except Exception:
            with _LEASE_LOCK:
                _RESERVED_NODES.discard(self.lease_key(provider_name, node))
            raise
        controller = f"http://127.0.0.1:{controller_port}"
        headers = {"Authorization": f"Bearer {secret}"}
        deadline = time.monotonic() + self.timeout
        while time.monotonic() < deadline:
            try:
                if requests.get(f"{controller}/version", headers=headers, timeout=2).status_code == 200:
                    break
            except requests.RequestException:
                time.sleep(0.25)
        else:
            process.terminate()
            try:
                process.wait(timeout=10)
            except subprocess.TimeoutExpired:
                process.kill()
            with _LEASE_LOCK:
                _RESERVED_NODES.discard(self.lease_key(provider_name, node))
            raise TimeoutError("Dedicated Mihomo instance did not start")
        proxy_url = f"http://127.0.0.1:{mixed_port}"
        try:
            response = requests.put(
                f"{controller}/proxies/{quote(self.group, safe='')}",
                headers={**headers, "Content-Type": "application/json"},
                json={"name": node},
                timeout=self.timeout,
            )
            response.raise_for_status()
            info = _exit_info_through(proxy_url, self.timeout)
            exit_ip = info["exit_ip"]
            if exit_ip and exit_ip in leased_exit_ips:
                raise RuntimeError(f"Dedicated proxy exit IP is already leased: {exit_ip}")
        except Exception:
            process.terminate()
            try:
                process.wait(timeout=10)
            except subprocess.TimeoutExpired:
                process.kill()
            with _LEASE_LOCK:
                _RESERVED_NODES.discard(self.lease_key(provider_name, node))
            raise
        assignment = VpnAssignment(
            region=region,
            node=node,
            exit_ip=exit_ip,
            exit_city=info["exit_city"],
            exit_country=info["exit_country"],
        )
        state_file.parent.mkdir(parents=True, exist_ok=True)
        state_file.write_text(json.dumps(asdict(assignment), ensure_ascii=False, indent=2), encoding="utf-8")
        runtime = IsolatedClashRuntime(
            assignment=assignment,
            proxy_url=proxy_url,
            controller=controller,
            secret=secret,
            pid=process.pid,
            created_at=time.time(),
            upstream_proxy_url=upstream_proxy_url,
            proxy_group=self.group,
            provider_name=provider_name,
            config_path=str(Path(base_config).resolve()),
        )
        runtime_file.write_text(json.dumps({
            **asdict(runtime),
            "assignment": asdict(assignment),
        }, ensure_ascii=False, indent=2), encoding="utf-8")
        return runtime

    @staticmethod
    def load_runtime(path: Path) -> IsolatedClashRuntime | None:
        '''从磁盘恢复账户独立 Mihomo 进程的运行参数。'''

        if not path.exists():
            return None
        try:
            payload = json.loads(path.read_text(encoding="utf-8"))
            payload["assignment"] = VpnAssignment(**payload["assignment"])
            return IsolatedClashRuntime(**payload)
        except (OSError, TypeError, ValueError, json.JSONDecodeError, KeyError):
            return None

    @staticmethod
    def destroy_isolated(runtime: IsolatedClashRuntime, runtime_file: Path) -> None:
        """Terminate one account's Mihomo process and clear its allocation record."""
        if _pid_alive(runtime.pid):
            subprocess.run(
                ["taskkill", "/PID", str(runtime.pid), "/T", "/F"],
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
                check=False,
                creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
            )
            deadline = time.monotonic() + 6
            while _pid_alive(runtime.pid) and time.monotonic() < deadline:
                time.sleep(0.1)
        runtime_file.unlink(missing_ok=True)
        with _LEASE_LOCK:
            _RESERVED_NODES.discard(
                ClashVpnManager.lease_key(runtime.provider_name, runtime.assignment.node)
            )

    @staticmethod
    def load(state_file: Path) -> VpnAssignment | None:
        '''读取账户上一次保存的节点和出口信息。'''

        if not state_file.exists():
            return None
        try:
            return VpnAssignment(**json.loads(state_file.read_text(encoding="utf-8")))
        except (OSError, TypeError, ValueError, json.JSONDecodeError):
            return None
