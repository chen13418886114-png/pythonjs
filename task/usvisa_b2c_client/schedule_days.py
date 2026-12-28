"""通过已登录 Chrome 查询北京可预约日期的便捷入口。"""

from __future__ import annotations

import json

from api_client import BrowserApiClient


def main() -> int:
    """调用浏览器接口客户端并打印北京预约日期响应。"""
    client = BrowserApiClient()
    try:
        result = client.schedule_days("BEIJING (\u5317\u4eac)")
        print(json.dumps(result, ensure_ascii=False, indent=2))
        return 0
    finally:
        client.close()


if __name__ == "__main__":
    raise SystemExit(main())
