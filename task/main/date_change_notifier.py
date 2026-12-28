"""按「国家 / 中心 / 类型」跟踪 CheckIsSlotAvailable 的 earliestDate，变化时发企业微信通知。

分组键由调用方传入（调度用的 dictVisaTypeKey，天然包含 中心 + 国家 + 类型），
状态持久化到 state/earliest_date_state.json，进程重启不会丢失基准。
"""

import json
import threading
from datetime import datetime
from pathlib import Path

import requests

from main_config import get_config

STATE_FILE = Path(__file__).resolve().parent / "state" / "earliest_date_state.json"
_lock = threading.Lock()


def _load_state():
    try:
        data = json.loads(STATE_FILE.read_text(encoding="utf-8"))
        return data if isinstance(data, dict) else {}
    except (OSError, ValueError):
        return {}


def _save_state(state):
    STATE_FILE.parent.mkdir(parents=True, exist_ok=True)
    tmp = STATE_FILE.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(state, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    tmp.replace(STATE_FILE)


def _send(text):
    url = get_config().earliest_date_webhook
    if not url:
        print("最早日期变化，但未配置 earliest_date_webhook，跳过通知", flush=True)
        return False
    try:
        resp = requests.post(url, json={"msgtype": "text", "text": {"content": text}}, timeout=10)
        ok = resp.status_code == 200 and resp.json().get("errcode") == 0
        if not ok:
            print(f"企业微信通知失败：{resp.status_code} {resp.text[:200]}", flush=True)
        return ok
    except Exception as exc:
        print(f"企业微信通知异常：{exc}", flush=True)
        return False


def notify_earliest_date_change(scope_key, earliest_date, *, country, center, visa_type="",
                                vac_code="", category_code="", group_key=""):
    """比较本次 earliestDate 与该分组上一次的值，不一致则通知；返回是否发送了通知。"""
    value = str(earliest_date or "").strip()
    now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    if not value:
        # 无位置 / 查询失败返回空值时，不覆盖上一次有效基准，也不发通知，
        # 避免「有日期 ↔ 无」来回跳变导致每轮刷屏。
        print(f"[日期跳过] {scope_key} 本次无 earliestDate，保持上次基准不变", flush=True)
        return False
    with _lock:
        state = _load_state()
        prev = state.get(scope_key)
        is_first = prev is None
        prev_value = str(prev.get("earliestDate") or "").strip() if isinstance(prev, dict) else ""

        state[scope_key] = {
            "earliestDate": value,
            "updatedAt": now,
            "country": country,
            "center": center,
            "visaType": visa_type,
        }

        if is_first:
            _save_state(state)
            print(f"[日期基准] {scope_key} 首次记录 earliestDate={value or '无'}", flush=True)
            if get_config().earliest_date_notify_on_first:
                return _send(f"【开始监控】{country} · {center} · {visa_type}\n首次最早日期：{value or '无'}\n时间：{now}")
            return False
        if prev_value == value:
            return False

        _save_state(state)
        text = "\n".join([
            "【最早日期变化】",
            f"国家：{country}　中心：{center}　类型：{visa_type}",
            f"分组：{group_key or scope_key}",
            f"中心码：{vac_code}　类型码：{category_code}",
            f"上一次：{prev_value or '无'}",
            f"本次　：{value or '无'}",
            f"时间：{now}",
        ])
        print("[日期变化通知] " + text.replace("\n", " | "), flush=True)
        return _send(text)
