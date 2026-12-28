from __future__ import annotations

import json
from datetime import datetime, timezone
from pathlib import Path


TASK_DIR = Path(__file__).resolve().parent.parent
TASK_PATH = TASK_DIR / "task.json"
ROUTE_PATH = TASK_DIR / "state" / "route-state.json"


def load(path: Path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def save(path: Path, value):
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


now = datetime.now(timezone.utc).isoformat().replace("+00:00", "Z")
task = load(TASK_PATH)
task["phase"] = "Port"
task["executionModel"]["secondaryTopics"] = ["framework-runtime", "session"]
task["frameworkRuntime"] = {
    "version": 1,
    "present": True,
    "runtimeKind": "nextjs-app-router",
    "loaderFamily": "next-client-chunks",
    "payloadMode": "react-server-components-server-actions",
    "boundaryStatus": "mapped",
    "hydrationStatus": "boundary-mapped",
    "modulePreloadStatus": "not-required-for-protocol-client",
    "islandBoundaryStatus": "not-applicable",
    "payloadArtifacts": [
        "createServerReference action identifiers",
        "Next-Router-State-Tree request header",
        "numbered text/x-component RSC response frames",
    ],
    "artifacts": ["run/framework-runtime-notes.md", "run/framework-payload-map.json"],
}
task["sessionLifecycle"] = {
    "version": 1,
    "present": True,
    "bootstrapStatus": "mapped",
    "tokenCarrier": "_auth_session cookie",
    "refreshStatus": "not-observed",
    "artifacts": ["run/session-notes.md", "run/VERIFICATION.txt"],
}
task["validation"] = {"status": "pending", "lastVerifiedAt": "", "notes": []}
save(TASK_PATH, task)

route = load(ROUTE_PATH)
route["phase"] = "Port"
route["syncStatus"] = "ready-for-closeout"
route["activeTracks"] = ["正式验证与收尾"]
route["activeEntrypoints"] = ["EP-002"]
route["updatedAt"] = now
for track in route.get("tracks", []):
    if str(track.get("id", "")).lower() == "b":
        track.update({
            "title": "正式验证与收尾",
            "target": "四角色协议 artifact",
            "inputs": "verify-once、task-close、assert-can-reply",
            "output": "validated deliverable",
            "priority": "high",
            "status": "IN_PROGRESS",
            "nextStep": "运行 verify-once 后 task-close",
            "updatedAt": now,
        })
entrypoints = [item for item in route.get("entrypoints", []) if item.get("id") != "EP-002"]
entrypoints.append({
    "id": "EP-002",
    "title": "正式验证与收尾",
    "hypothesis": "四角色、专题 artifact 与 task 状态均满足 closeout 门禁。",
    "boundTopics": ["protocol", "framework-runtime", "session"],
    "targetTrack": "B",
    "rationale": "最新代码、自测、补丁和回滚证据已经齐备。",
    "cost": "low",
    "expectedGain": "high",
    "probe": "运行 node run/verify-once.mjs，再执行 task-close。",
    "successCriteria": "verify-once、task-close、assert-can-reply 全部退出 0。",
    "failureCriteria": "任一正式门禁输出具体缺失项。",
    "status": "ACTIVE",
    "resultSummary": "",
    "evidenceRefs": ["run/VERIFICATION.txt"],
    "nextOnSuccess": "closeout",
    "nextOnFailure": "按门禁输出修正后重跑",
    "updatedAt": now,
    "attemptCount": 0,
    "lastProductiveRound": "",
    "productiveEvidenceCount": 0,
})
route["entrypoints"] = entrypoints
route["execution"] = {
    "status": "ready-to-continue",
    "autoAdvanceEligible": True,
    "pauseCategory": "none",
    "pauseReason": "",
    "nextEntrypointId": "EP-002",
    "nextPhase": "Port",
    "nextExecutableAction": "运行 node run/verify-once.mjs，再执行 task-close。",
    "summary": "正式验证与收尾入口已建立。",
    "updatedAt": now,
}
save(ROUTE_PATH, route)
print(json.dumps({"task": str(TASK_PATH), "route": str(ROUTE_PATH), "entrypoint": "EP-002"}, ensure_ascii=False))
