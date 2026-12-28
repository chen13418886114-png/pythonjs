"""Repeatable verification for the reconstructed registration client and API."""
from __future__ import annotations

import json
import threading
import urllib.error
import urllib.request
from http.server import ThreadingHTTPServer

import registration_api
from pure_tlscontact_registration import TLSContactRegistrationClient, self_test


def verify_local_api() -> dict:
    server = ThreadingHTTPServer(("127.0.0.1", 0), registration_api.Handler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    base_url = f"http://127.0.0.1:{server.server_address[1]}"
    try:
        with urllib.request.urlopen(f"{base_url}/health", timeout=5) as response:
            health_status = response.status
            health_body = json.load(response)

        request = urllib.request.Request(
            f"{base_url}/v1/registration/verify-code",
            data=json.dumps({"flow_id": "missing", "code": "000000"}).encode(),
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        try:
            urllib.request.urlopen(request, timeout=5)
            missing_status = 200
            missing_body = {}
        except urllib.error.HTTPError as exc:
            missing_status = exc.code
            missing_body = json.loads(exc.read())
    finally:
        server.shutdown()
        server.server_close()
        thread.join()

    assert health_status == 200 and health_body == {"ok": True, "active_flows": 0}
    assert missing_status == 404
    assert missing_body == {"error": "flow_not_found_or_expired"}
    return {
        "health": {"status": health_status, "body": health_body},
        "missing_flow": {"status": missing_status, "body": missing_body},
    }


def main() -> None:
    result = {
        "unit": self_test(),
        "live_action_discovery": TLSContactRegistrationClient().bootstrap(),
        "local_api": verify_local_api(),
    }
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
