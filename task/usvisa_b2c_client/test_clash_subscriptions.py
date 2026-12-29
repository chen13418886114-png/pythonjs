"""Tests for Clash Verge subscription discovery and exclusion."""

import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import yaml

from clash_subscriptions import discover_clash_subscriptions


def _write_profile(profiles_dir: Path, file_name: str, name: str, group: str) -> None:
    config = {
        "proxies": [
            {"name": "US-01", "type": "ss", "server": "us.example", "port": 443},
            {"name": "JP-01", "type": "ss", "server": "jp.example", "port": 443},
        ],
        "proxy-groups": [
            {"name": group, "type": "select", "proxies": ["US-01", "JP-01"]},
        ],
    }
    (profiles_dir / file_name).write_text(
        yaml.safe_dump(config, allow_unicode=True, sort_keys=False),
        encoding="utf-8",
    )


class ClashSubscriptionsDiscoveryTests(unittest.TestCase):
    def test_discovers_remote_profiles_and_skips_local_ones(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            profiles_dir = root / "profiles"
            profiles_dir.mkdir()
            _write_profile(profiles_dir, "AAA111.yaml", "飞鸟云", "飞鸟云")
            _write_profile(profiles_dir, "BBB222.yaml", "魔戒.net", "节点选择")
            (profiles_dir / "Merge.yaml").write_text("mode: rule\n", encoding="utf-8")
            index = root / "profiles.yaml"
            index.write_text(
                "current: AAA111\n"
                "items:\n"
                "- uid: m1\n  type: merge\n  name: null\n  file: Merge.yaml\n"
                "- uid: AAA111\n  type: remote\n  name: 飞鸟云\n  file: AAA111.yaml\n"
                "- uid: BBB222\n  type: remote\n  name: 魔戒.net\n  file: BBB222.yaml\n",
                encoding="utf-8",
            )
            with patch.dict("os.environ", {"APPDATA": str(root)}, clear=False):
                found = discover_clash_subscriptions(profiles_yaml=str(index))

        self.assertEqual([item["name"] for item in found], ["飞鸟云", "魔戒.net"])

    def test_selects_subscription_group_over_generic_global(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            profiles_dir = root / "profiles"
            profiles_dir.mkdir()
            config = {
                "proxies": [
                    {"name": "US-01", "type": "ss", "server": "us.example", "port": 443},
                ],
                "proxy-groups": [
                    {"name": "GLOBAL", "type": "select", "proxies": ["US-01"]},
                    {"name": "Proxies", "type": "select", "proxies": ["US-01"]},
                    {"name": "节点选择", "type": "select", "proxies": ["US-01"]},
                ],
            }
            (profiles_dir / "CCC333.yaml").write_text(
                yaml.safe_dump(config, allow_unicode=True, sort_keys=False),
                encoding="utf-8",
            )
            index = root / "profiles.yaml"
            index.write_text(
                "items:\n"
                "- uid: CCC333\n  type: remote\n  name: 魔戒.net\n  file: CCC333.yaml\n",
                encoding="utf-8",
            )
            found = discover_clash_subscriptions(profiles_yaml=str(index))

        self.assertEqual(found[0]["group"], "节点选择")

    def test_deduplicates_identical_subscription_files(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            profiles_dir = root / "profiles"
            profiles_dir.mkdir()
            _write_profile(profiles_dir, "AAA111.yaml", "西游云", "西游云")
            _write_profile(profiles_dir, "BBB222.yaml", "西游云", "西游云")
            index = root / "profiles.yaml"
            index.write_text(
                "items:\n"
                "- uid: AAA111\n  type: remote\n  name: 西游云\n  file: AAA111.yaml\n"
                "- uid: BBB222\n  type: remote\n  name: 西游云\n  file: BBB222.yaml\n",
                encoding="utf-8",
            )
            found = discover_clash_subscriptions(profiles_yaml=str(index))

        self.assertEqual(len(found), 1)
        self.assertTrue(found[0]["config"].endswith("AAA111.yaml"))

    def test_discovery_falls_back_to_appdata_index(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            profiles_dir = root / "profiles"
            profiles_dir.mkdir()
            _write_profile(profiles_dir, "AAA111.yaml", "西游云", "西游云")
            index = root / "profiles.yaml"
            index.write_text(
                "items:\n"
                "- uid: AAA111\n  type: remote\n  name: 西游云\n  file: AAA111.yaml\n",
                encoding="utf-8",
            )
        with patch.dict("os.environ", {"APPDATA": str(root), "CLASH_VERGE_PROFILES_YAML": ""}, clear=True):
            found = discover_clash_subscriptions(base_config="C:\\nonexistent\\clash-verge.yaml")

        self.assertEqual([item["name"] for item in found], ["西游云"])


class ClashSubscriptionExclusionTests(unittest.TestCase):
    @staticmethod
    def _load_with_env(env: dict[str, str], discovered: list[dict[str, str]]):
        import importlib
        import task_runner

        module_env = dict(env)
        module_env["CLASH_SUBSCRIPTIONS_JSON"] = ""
        module_env["CLASH_SUBSCRIPTIONS_EXCLUDE"] = env.get("CLASH_SUBSCRIPTIONS_EXCLUDE", "")
        module_env["CLASH_VERGE_PROFILES_YAML"] = ""
        module_env["CLASH_BASE_CONFIG"] = "C:\\nonexistent\\clash-verge.yaml"
        module_env["APPDATA"] = str(Path(__file__).parent / "__no_clash_verge__")
        with patch.dict("os.environ", module_env, clear=False), patch.object(
            task_runner, "_resolve_clash_subscription_config",
            side_effect=lambda _name, _group, configured_path: configured_path,
        ), patch.object(
            task_runner, "discover_clash_subscriptions", return_value=discovered
        ):
            importlib.reload(task_runner)
            result = task_runner.CLASH_SUBSCRIPTIONS, task_runner.CLASH_SUBSCRIPTIONS_EXCLUDED
        importlib.reload(task_runner)
        return result

    def test_auto_discovery_with_exclude_and_manual_override(self) -> None:
        discovered = [
            {"name": "良心云", "config": "liangxin.yaml", "group": "良心云"},
            {"name": "飞鸟云", "config": "feiniao.yaml", "group": "飞鸟云"},
            {"name": "魔戒.net", "config": "mojie.yaml", "group": "节点选择"},
        ]
        subscriptions, excluded = self._load_with_env(
            {"CLASH_SUBSCRIPTIONS_EXCLUDE": "良心云"}, discovered
        )
        self.assertEqual(excluded, ("良心云",))
        self.assertEqual([sub.name for sub in subscriptions], ["飞鸟云", "魔戒.net"])
        self.assertEqual([sub.group for sub in subscriptions], ["飞鸟云", "节点选择"])

        manual = [
            {"name": "A", "config": "a.yaml", "group": "良心云"},
            {"name": "B", "config": "b.yaml", "group": "B"},
        ]
        subscriptions, excluded = self._load_with_env(
            {
                "CLASH_SUBSCRIPTIONS_JSON": json.dumps(manual, ensure_ascii=False),
                "CLASH_SUBSCRIPTIONS_EXCLUDE": json.dumps(["良心云"], ensure_ascii=False),
            },
            discovered,
        )
        self.assertEqual(excluded, ("良心云",))
        self.assertEqual([sub.name for sub in subscriptions], ["B"])

    def test_exclude_supports_multiple_delimiters_and_case(self) -> None:
        discovered = [
            {"name": "LiangXin", "config": "a.yaml", "group": "良心云"},
            {"name": "B", "config": "b.yaml", "group": "B"},
            {"name": "C", "config": "c.yaml", "group": "C"},
        ]
        subscriptions, excluded = self._load_with_env(
            {"CLASH_SUBSCRIPTIONS_EXCLUDE": "liangxin，C"}, discovered
        )
        self.assertEqual(excluded, ("liangxin", "C"))
        self.assertEqual([sub.name for sub in subscriptions], ["B"])


if __name__ == "__main__":
    unittest.main()
