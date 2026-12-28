"""使用协议会话查询“管理申请”列表的便捷入口。"""

from __future__ import annotations

import json

from api_client import ProtocolApiClient


def main() -> int:
    """输出当前账号可见的申请记录。"""
    client = ProtocolApiClient()
    result = client.manage_applications()
    print(json.dumps(result, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
