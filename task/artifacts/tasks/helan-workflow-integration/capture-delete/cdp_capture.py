#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
CDP 只读网络抓包：把用户手动操作登录页时产生的请求/响应逐条落盘。

不点击、不注入、不改页面，只监听 DevTools Network 事件。
用法：python cdp_capture.py [--port 9338] [--minutes 40]
停止：在 capture/ 下创建 STOP 文件，或等待 --minutes 超时。
产物：capture/network.jsonl（全量事件）、capture/responses/*.txt（响应体）、
      capture/summary.json（按请求聚合的业务接口摘要）
"""
from __future__ import annotations

import argparse
import json
import os
import re
import sys
import time
import urllib.request
from pathlib import Path

import websocket

HERE = Path(__file__).resolve().parent
STATIC_RE = re.compile(
    r"\.(js|css|woff2?|ttf|png|jpe?g|gif|svg|ico|webp)(\?|$)", re.I
)


def log(line: str) -> None:
    print(f"[{time.strftime('%H:%M:%S')}] {line}", flush=True)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--port", type=int, default=9338)
    ap.add_argument("--minutes", type=int, default=40)
    args = ap.parse_args()

    out = HERE / "network.jsonl"
    resp_dir = HERE / "responses"
    stop_file = HERE / "STOP"
    resp_dir.mkdir(exist_ok=True)
    if stop_file.exists():
        stop_file.unlink()

    deadline = time.time() + args.minutes * 60
    targets = json.load(urllib.request.urlopen(f"http://127.0.0.1:{args.port}/json/list", timeout=8))
    page = next((t for t in targets if t.get("type") == "page"), None)
    if not page:
        log("没有找到 page target")
        return 1
    log(f"挂载页面: {page.get('title')} | {page.get('url')}")

    ws = websocket.create_connection(page["webSocketDebuggerUrl"], timeout=15)
    msg_id = 0

    def send(method: str, params: dict | None = None) -> int:
        nonlocal msg_id
        msg_id += 1
        ws.send(json.dumps({"id": msg_id, "method": method, "params": params or {}}))
        return msg_id

    def wait_result(want_id: int, timeout: float = 5.0) -> dict:
        end = time.time() + timeout
        ws.settimeout(0.5)
        while time.time() < end:
            try:
                msg = json.loads(ws.recv())
            except Exception:
                continue
            if msg.get("id") == want_id:
                return msg
        return {}

    send("Page.enable")
    send("Network.enable", {"maxTotalBufferSize": 100 * 1024 * 1024,
                            "maxResourceBufferSize": 50 * 1024 * 1024,
                            "maxPostDataSize": 512 * 1024})
    log("Network.enable 完成，等待用户操作…")

    requests: dict[str, dict] = {}
    saved_bodies: set[str] = set()
    event_count = 0
    pending_bodies: dict[int, str] = {}

    with out.open("a", encoding="utf-8") as fh:
        while time.time() < deadline and not stop_file.exists():
            ws.settimeout(0.5)
            try:
                msg = json.loads(ws.recv())
            except Exception:
                continue
            method = msg.get("method", "")
            params = msg.get("params", {})

            if method == "Network.requestWillBeSent":
                req = params.get("request", {})
                rid = params.get("requestId", "")
                url = req.get("url", "")
                if url.startswith(("data:", "blob:")):
                    continue
                entry = {
                    "ts": time.strftime("%Y-%m-%d %H:%M:%S"),
                    "event": "request",
                    "requestId": rid,
                    "method": req.get("method"),
                    "url": url,
                    "type": params.get("type"),
                    "headers": req.get("headers", {}),
                    "postData": req.get("postData", ""),
                    "hasPostData": req.get("hasPostData", False),
                }
                requests[rid] = entry
                fh.write(json.dumps(entry, ensure_ascii=False) + "\n")
                fh.flush()
                event_count += 1
                if not STATIC_RE.search(url):
                    action = req.get("headers", {}).get("Next-Action", "")
                    log(f"{req.get('method')} {url[:130]}"
                        + (f"  Next-Action={action}" if action else ""))

            elif method == "Network.responseReceived":
                rid = params.get("requestId", "")
                resp = params.get("response", {})
                entry = {
                    "ts": time.strftime("%Y-%m-%d %H:%M:%S"),
                    "event": "response",
                    "requestId": rid,
                    "status": resp.get("status"),
                    "mimeType": resp.get("mimeType"),
                    "url": resp.get("url"),
                    "headers": resp.get("headers", {}),
                }
                fh.write(json.dumps(entry, ensure_ascii=False) + "\n")
                fh.flush()
                event_count += 1
                if rid in requests:
                    requests[rid]["status"] = resp.get("status")
                    requests[rid]["mimeType"] = resp.get("mimeType")
            elif method == "Network.loadingFinished":
                rid = params.get("requestId", "")
                fh.write(json.dumps({"ts": time.strftime("%Y-%m-%d %H:%M:%S"),
                                    "event": "finished", "requestId": rid,
                                    "encodedDataLength": params.get("encodedDataLength")},
                                   ensure_ascii=False) + "\n")
                fh.flush()
                # 响应完成后再取 body，避免 "No resource with given identifier found"
                if rid in requests and not STATIC_RE.search(requests[rid]["url"]) \
                        and rid not in saved_bodies:
                    saved_bodies.add(rid)
                    pending_bodies[send("Network.getResponseBody", {"requestId": rid})] = rid

            elif msg.get("id") in pending_bodies:
                rid = pending_bodies.pop(msg["id"])
                body = msg.get("result", {}).get("body", "")
                if body:
                    safe = re.sub(r"[^A-Za-z0-9_.-]", "_", rid)[-60:]
                    path = resp_dir / f"{safe}.txt"
                    path.write_text(body, encoding="utf-8", errors="replace")
                    if rid in requests:
                        requests[rid]["body_file"] = str(path)
                        requests[rid]["body_size"] = len(body)

            # 有新的 page target（用户可能新开标签）时打印提示
            if method == "Target.targetCreated":
                log("检测到新 target，如需抓取请重启本脚本")

        summary = [v for v in requests.values()
                   if not STATIC_RE.search(v.get("url", ""))]
        (HERE / "summary.json").write_text(
            json.dumps({"captured_at": time.strftime("%Y-%m-%d %H:%M:%S"),
                        "event_count": event_count, "requests": summary},
                       ensure_ascii=False, indent=2), encoding="utf-8")
        log(f"抓包结束：{event_count} 事件，{len(summary)} 个非静态请求，摘要已写 summary.json")
    ws.close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
