"""Tests for subscription-node filtering and exit-IP detection."""

import tempfile
import unittest
from pathlib import Path
from unittest.mock import Mock, patch

import requests
import yaml

from clash_vpn import (
    SUYING_DNS_SERVERS,
    ClashVpnManager,
    _apply_provider_dns_override,
    _exit_info_through,
    _pid_alive,
)


class ClashVpnTests(unittest.TestCase):
    """验证订阅节点筛选、进程探测和出口 IP 回退逻辑。"""

    @patch("clash_vpn.os.kill", side_effect=SystemError("invalid Windows process handle"))
    def test_pid_alive_handles_windows_system_error(self, _mock_kill: Mock) -> None:
        self.assertFalse(_pid_alive(12345))

    def test_suying_runtime_uses_stable_node_dns(self) -> None:
        config = {
            "dns": {
                "proxy-server-nameserver": ["https://query.nmsls.pub/dns-query"],
                "fallback": ["https://1.1.1.1/dns-query"],
                "fallback-filter": {"geoip": True},
            }
        }

        _apply_provider_dns_override(config, "\u901f\u9e70", "\u901f\u9e70666")

        self.assertEqual(
            config["dns"]["proxy-server-nameserver"],
            SUYING_DNS_SERVERS,
        )
        self.assertEqual(config["dns"]["default-nameserver"], SUYING_DNS_SERVERS)
        self.assertNotIn("fallback", config["dns"])
        self.assertNotIn("fallback-filter", config["dns"])

    def test_other_provider_keeps_subscription_dns(self) -> None:
        config = {"dns": {"proxy-server-nameserver": ["https://example.test/dns-query"]}}

        _apply_provider_dns_override(config, "other", "other")

        self.assertEqual(
            config["dns"]["proxy-server-nameserver"],
            ["https://example.test/dns-query"],
        )

    def test_config_nodes_exclude_subscription_metadata(self) -> None:
        config = {
            "proxies": [
                {"name": "剩余流量：500 GB", "type": "anytls", "server": "metadata.invalid"},
                {"name": "套餐到期：2027-01-10", "type": "anytls", "server": "metadata.invalid"},
                {"name": "距离下次重置剩余：31 天", "type": "vless", "server": "metadata.invalid"},
                {"name": "网址：www.xiyou.us", "type": "anytls", "server": "metadata.invalid"},
                {"name": "日本｜AI", "type": "anytls", "server": "jp.example"},
                {"name": "澳大利亚｜AI", "type": "anytls", "server": "au.example"},
            ],
            "proxy-groups": [{
                "name": "西游云",
                "type": "select",
                "proxies": [
                    "剩余流量：500 GB",
                    "套餐到期：2027-01-10",
                    "距离下次重置剩余：31 天",
                    "网址：www.xiyou.us",
                    "日本｜AI",
                    "澳大利亚｜AI",
                ],
            }],
        }
        with tempfile.TemporaryDirectory() as directory:
            config_path = Path(directory) / "subscription.yaml"
            config_path.write_text(
                yaml.safe_dump(config, allow_unicode=True, sort_keys=False),
                encoding="utf-8",
            )
            nodes = ClashVpnManager.available_config_nodes(str(config_path), "西游云")

        self.assertEqual(nodes, {"日本": ["日本｜AI"], "澳大利亚": ["澳大利亚｜AI"]})

    @patch("clash_vpn.requests.get")
    def test_exit_ip_detection_falls_back_to_next_endpoint(self, mock_get: Mock) -> None:
        response = Mock()
        response.raise_for_status.return_value = None
        response.json.return_value = {
            "ip": "203.0.113.8",
            "city": "Tokyo",
            "country_iso": "JP",
        }
        mock_get.side_effect = [requests.RequestException("unexpected eof"), response]

        result = _exit_info_through("http://127.0.0.1:7897", 5)

        self.assertEqual(result, {
            "exit_ip": "203.0.113.8",
            "exit_city": "Tokyo",
            "exit_country": "JP",
        })
        self.assertEqual(mock_get.call_count, 2)


if __name__ == "__main__":
    unittest.main()
