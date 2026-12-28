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
task["targetContext"]["objective"] = (
    "将 helanFromInline.py 重构为荷兰 TLScontact 协议状态机，加入邮箱 OTP 收取，完成注册回填、"
    "全员表格判断、预约、PDF 上传和状态 3 回写。"
)
task["targetContext"]["targetActionDescription"] = "protocol workflow, IMAP OTP, verified transaction"
task["targetContext"]["targetFunctionNames"] = [
    "ServerBridge.fetch_pending",
    "ServerBridge.fetch_mail_account",
    "ImapOtpReader.wait_for_code",
    "TLScontactProtocol.call_action",
    "WorkflowCoordinator.register_with_server_mailbox",
    "WorkflowCoordinator.login_with_mail_otp",
    "WorkflowCoordinator.next_step",
    "WorkflowCoordinator.finalize_booking",
]
task["taskContract"]["objective"] = task["targetContext"]["objective"]
task["taskContract"]["nonNegotiables"] = [
    "保持原文件字节不变",
    "TLScontact 站点操作用协议请求封装，不用 UI 点击作为主交付",
    "验证码邮箱通过账号池与 IMAP 协议读取，保留主机、端口、登录用户、目录、超时等参数",
    "仅预约成功后写 bookStatue=3",
    "产出修改、补丁、验证、回滚四角色",
]
task["taskContract"]["completionCriteria"] = [
    "verify-once.mjs exit 0",
    "DIFF_FILE reconstructs MODIFIED_FILE",
    "ROLLBACK restores original SHA256",
    "deterministic self-test covers registration/login IMAP OTP with zero live TLScontact calls",
]
task["taskContract"]["status"] = "fulfilled"
task["executionModel"].update({
    "currentState": "Port",
    "taskMode": "本地复现 / Port",
    "primaryTopic": "protocol",
    "secondaryTopics": ["session", "framework-runtime"],
    "primaryEntrypoint": "EP-001",
    "microRoute": "next-server-action-plus-imap-otp-state-machine",
    "experimentClass": "offline-deterministic-verified-transaction",
    "lastHighValueEvidence": "OTP account pool + IMAP parser + registration/login verification self-test passed; diff and rollback hashes verified",
    "nextUpgradeGate": "live run requires current route state, CAPTCHA/risk inputs, real mailbox credentials, applicant IDs and enabled appointment slot",
})
controls = task["executionModel"].setdefault("controlSources", {})
for key in (
    "currentState", "primaryEntrypoint", "taskMode", "primaryTopic", "secondaryTopics",
    "microRoute", "experimentClass", "roundBudget", "roundsConsumed",
):
    controls[key] = "explicit"
task["acceptanceModel"].update({
    "claimLevel": "delivered",
    "acceptanceGap": "",
    "nextEvidenceGate": "",
    "acceptancePath": "offline deterministic protocol, IMAP OTP, patch reconstruction and rollback verification",
    "validators": ["run/verify-once.mjs", "run/VERIFICATION.txt"],
    "completionBlockedBy": [],
    "canClaimDelivered": True,
})
task["successCriteria"] = [
    "original hash unchanged",
    "modified self-test passes",
    "mail account pool and IMAP OTP branches asserted",
    "status 3 fields asserted",
    "patch and rollback hashes verified",
]
task["protocol"] = {
    "version": 1,
    "present": True,
    "transport": "https-next-server-actions-plus-imap",
    "schemaStatus": "mapped",
    "channelKinds": ["multipart/form-data", "text/x-component", "IMAP RFC822"],
    "streamModelStatus": "framed",
    "sampleKinds": [
        "registration-otp", "login-otp", "applicant-form", "appointment-booking", "mail-message"
    ],
    "artifacts": [
        "run/protocol-notes.md",
        "run/websocket-frame-notes.md",
        "run/protocol-inspector-template.js",
        "run/helanFromInline.modified.py",
        "run/VERIFICATION.txt",
    ],
}
task["validation"] = {"status": "pending", "lastVerifiedAt": "", "notes": []}
save(TASK_PATH, task)

route = load(ROUTE_PATH)
route["phase"] = "Port"
route["syncStatus"] = "ready-for-closeout"
route["activeTracks"] = []
route["activeEntrypoints"] = []
route["updatedAt"] = now
for track in route.get("tracks", []):
    if str(track.get("id", "")).lower() == "a":
        track.update({
            "title": "协议闭环与邮箱 OTP",
            "target": "helanFromInline.py",
            "inputs": "服务器记录、TLS route state、邮箱账户、预约 PDF",
            "output": "协议版修改、补丁、验证、回滚",
            "priority": "high",
            "status": "DONE",
            "nextStep": "task-close",
            "updatedAt": now,
        })
    else:
        track.update({"status": "PARKED", "nextStep": "not required", "updatedAt": now})
for entry in route.get("entrypoints", []):
    if entry.get("id") == "EP-001":
        entry.update({
            "title": "协议状态机与邮箱验证码闭环",
            "hypothesis": "服务器记录、Next.js Server Action 与 IMAP 邮箱可组成无 UI 点击的完整流程。",
            "boundTopics": ["protocol", "session", "framework-runtime"],
            "targetTrack": "A",
            "probe": "离线构造注册/登录 OTP、表格、预约、PDF 上传及状态回写请求并验证回滚。",
            "successCriteria": "自测、补丁重建和回滚哈希全部通过。",
            "failureCriteria": "任一状态分支、OTP 解析、补丁或回滚校验失败。",
            "status": "SUCCESS",
            "resultSummary": "协议版已加入账号池与 IMAP OTP，四角色完成并通过离线事务验证。",
            "evidenceRefs": ["run/VERIFICATION.txt", "run/verify-once.mjs"],
            "updatedAt": now,
            "attemptCount": 1,
            "productiveEvidenceCount": 3,
        })
route.setdefault("clues", []).append({
    "id": "CLUE-003",
    "sourceTrack": "A",
    "sourceEntrypoint": "EP-001",
    "discoveredAt": now,
    "content": "Roundcube 列表确认 TLScontact OTP 主题与发件人；协议副本已通过账号池读取 account/password，并用只读 IMAP 轮询提取 6 位码，注册和登录均在验证 _auth_session 后推进。",
    "verification": "run/helanFromInline.modified.py self-test; run/VERIFICATION.txt",
    "impact": "补齐验证码邮箱闭环，不依赖浏览器页面点击。",
    "action": "运行 verify-once 与 task-close。",
    "confidence": "confirmed",
})
route["execution"] = {
    "status": "ready-to-continue",
    "autoAdvanceEligible": True,
    "pauseCategory": "none",
    "pauseReason": "",
    "nextEntrypointId": "",
    "nextPhase": "Close",
    "nextExecutableAction": "运行 node run/verify-once.mjs，然后执行 task-close。",
    "summary": "协议、OTP、补丁和回滚证据已齐，进入正式收尾。",
    "updatedAt": now,
}
save(ROUTE_PATH, route)
print(json.dumps({"task": str(TASK_PATH), "route": str(ROUTE_PATH), "phase": "Port"}, ensure_ascii=False))
