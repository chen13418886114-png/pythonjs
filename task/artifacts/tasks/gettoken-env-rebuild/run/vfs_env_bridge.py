from __future__ import annotations

import json
import base64
import subprocess
from pathlib import Path
from typing import Any


class VfsEnvironment:
    def __init__(self, node_binary: str = "node") -> None:
        self.node_binary = node_binary
        self.root = Path(__file__).resolve().parent
        self.runtime = self.root / "pure-env-runtime.cjs"

    def run(self, script: str | Path, payload: dict[str, Any] | None = None) -> dict[str, Any]:
        script_path = Path(script)
        if not script_path.is_absolute():
            script_path = self.root / script_path
        input_json = json.dumps(payload or {}, ensure_ascii=False).encode("utf-8")
        encoded_input = base64.b64encode(input_json).decode("ascii")
        completed = subprocess.run(
            [self.node_binary, str(self.runtime), str(script_path), encoded_input],
            check=False, capture_output=True, text=True, encoding="utf-8",
        )
        if completed.returncode:
            raise RuntimeError(completed.stderr.strip() or "Node environment runtime failed")
        return json.loads(completed.stdout)

    def get_token_info_fixture(
        self,
        proxy: dict[str, str] | None,
        country_code: str,
        user_name: str,
        clientsource: str = "LOCAL_CLIENTSOURCE_FIXTURE",
    ) -> tuple[str, str, dict[str, str] | None, str]:
        """Return a local fixture with the same tuple shape as getTokenInfo."""
        result = self.run("env-fixture.js", {"countryCode": country_code, "user": user_name})
        nonce = result["result"]["nonceHex"]
        token = f"TURNSTILE_FIXTURE_{nonce}"
        cf_cookie = f"cf_clearance=CF_FIXTURE_{nonce}; "
        return token, cf_cookie, proxy, clientsource


if __name__ == "__main__":
    env = VfsEnvironment()
    print(json.dumps(env.run("env-fixture.js", {"user": "local@example.test"}), ensure_ascii=False, indent=2))
