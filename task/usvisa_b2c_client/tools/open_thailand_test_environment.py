"""Open one isolated Thailand TgeBrowser environment for manual verification."""

from __future__ import annotations

import json
import time
from datetime import datetime
from pathlib import Path

from patchright.sync_api import sync_playwright

import task_runner
from fingerprint_browser import TgeBrowserClient


THAILAND_NODE = "泰国"
THAILAND_SIGN_IN_URL = "https://www.usvisascheduling.com/th-TH/SignIn"


def read_browser_identity(cdp_endpoint: str) -> dict[str, object]:
    """Read the live language and timezone without closing the remote browser."""

    last_error: Exception | None = None
    with sync_playwright() as playwright:
        browser = playwright.chromium.connect_over_cdp(cdp_endpoint)
        context = browser.contexts[0]
        page = context.pages[0] if context.pages else context.new_page()
        for _ in range(12):
            try:
                page.wait_for_timeout(1_000)
                identity = page.evaluate(
                    """() => ({
                        language: navigator.language || '',
                        languages: Array.from(navigator.languages || []),
                        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || '',
                        userAgent: navigator.userAgent || '',
                        title: document.title || '',
                        url: location.href,
                        bodyText: (document.body?.innerText || '').slice(0, 600)
                    })"""
                )
                return dict(identity)
            except Exception as exc:  # Navigation can replace the execution context.
                last_error = exc
                time.sleep(0.5)
        raise RuntimeError(f"Browser identity inspection failed: {last_error}")


def main() -> int:
    subscription = next(
        (item for item in task_runner.CLASH_SUBSCRIPTIONS if item.name == "西游云"),
        None,
    )
    if subscription is None:
        raise RuntimeError("西游云 subscription is absent from CLASH_SUBSCRIPTIONS_JSON")

    test_id = f"manual-thailand-{datetime.now().strftime('%Y%m%d-%H%M%S')}"
    test_dir = task_runner.TASK_ENVIRONMENT_DIR / "manual_tests" / test_id
    test_dir.mkdir(parents=True, exist_ok=True)
    runtime_file = test_dir / "clash_runtime.json"
    vpn_state_file = test_dir / "vpn_state.json"

    vpn_manager = task_runner.clash_manager_for(subscription)
    runtime = vpn_manager.ensure_isolated(
        runtime_file,
        vpn_state_file,
        test_id,
        task_runner.LOGIN_TTL_SECONDS,
        rotate=True,
        mihomo_executable=task_runner.CLASH_MIHOMO_EXECUTABLE,
        base_config=subscription.config,
        provider_name=subscription.name,
        preferred_node=THAILAND_NODE,
    )
    if runtime.assignment.node != THAILAND_NODE:
        vpn_manager.destroy_isolated(runtime, runtime_file)
        raise RuntimeError(
            f"Requested Thailand but Mihomo selected {runtime.assignment.node!r}"
        )

    browser_client = TgeBrowserClient(
        task_runner.TGEBROWSER_API_URL,
        task_runner.TGEBROWSER_TOKEN,
        timeout=task_runner.REQUEST_TIMEOUT_SECONDS,
    )
    env_id, browser_name = browser_client.create(
        test_id,
        runtime.proxy_url,
        THAILAND_SIGN_IN_URL,
    )
    environment = browser_client.start(env_id, browser_name)
    browser_client.wait_until_ready(environment)
    identity = read_browser_identity(environment.cdp_endpoint)

    state = {
        "test_id": test_id,
        "test_dir": str(test_dir),
        "env_id": environment.env_id,
        "browser_name": environment.browser_name,
        "debug_port": environment.debug_port,
        "cdp_endpoint": environment.cdp_endpoint,
        "proxy_url": runtime.proxy_url,
        "vpn_node": runtime.assignment.node,
        "vpn_region": runtime.assignment.region,
        "vpn_exit_ip": runtime.assignment.exit_ip,
        "vpn_exit_city": runtime.assignment.exit_city,
        "vpn_exit_country": runtime.assignment.exit_country,
        "start_url": THAILAND_SIGN_IN_URL,
        "browser_identity": identity,
        "created_at": time.time(),
        "note": "The browser and dedicated Mihomo process are intentionally left running.",
    }
    state_file = test_dir / "manual_test_state.json"
    state_file.write_text(
        json.dumps(state, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    print(json.dumps(state, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
