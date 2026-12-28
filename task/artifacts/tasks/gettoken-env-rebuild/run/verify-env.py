from __future__ import annotations

from vfs_env_bridge import VfsEnvironment


env = VfsEnvironment()
output = env.run("env-fixture.js", {"user": "local@example.test", "countryCode": "deu"})
result = output["result"]

assert result["fixture"] is True
assert result["page"] == "/chn/zh/deu/login"
assert result["language"] == "zh-CN"
assert result["platform"] == "Win32"
assert result["webdriver"] is False
assert "navigator.webdriver" in output["trace"]

tuple_result = env.get_token_info_fixture(
    {"http": "http://127.0.0.1:8080"}, "deu", "local@example.test"
)
assert len(tuple_result) == 4
assert tuple_result[0].startswith("TURNSTILE_FIXTURE_")
assert tuple_result[1].startswith("cf_clearance=CF_FIXTURE_")
assert tuple_result[3] == "LOCAL_CLIENTSOURCE_FIXTURE"

print("verify-env: passed")
