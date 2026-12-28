#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
easy-good.com 邮件服务器 —— 本地异地备份工具

依赖：pip install paramiko
用法：
    python mail_backup.py              # 拉取服务器上最新一份备份（默认）
    python mail_backup.py --trigger    # 先在服务器生成一份新备份，再拉取

建议配合 Windows 任务计划程序每天自动运行（每天 04:30）。
本地保留最近 30 份备份，服务器保留最近 30 份。

注意：本文件包含服务器连接信息，请勿外发或上传到公开仓库。
"""
import os
import sys
import hashlib
import datetime
import paramiko

# ==================== 配置 ====================
SSH_HOST = "192.129.143.168"
SSH_USER = "root"
SSH_PASS = "7rFqvNh2c8vN"
REMOTE_DIR = "/root/backups"
LOCAL_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "mail_backups")
KEEP_LOCAL = 30
# ==============================================


def log(msg: str):
    print(f"[{datetime.datetime.now():%Y-%m-%d %H:%M:%S}] {msg}", flush=True)


def sha256_file(path: str) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def main():
    trigger = "--trigger" in sys.argv
    os.makedirs(LOCAL_DIR, exist_ok=True)

    client = paramiko.SSHClient()
    client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
    client.connect(SSH_HOST, username=SSH_USER, password=SSH_PASS,
                   timeout=20, look_for_keys=False, allow_agent=False)

    try:
        if trigger:
            log("触发服务器端全量备份...")
            _, out, err = client.exec_command("/usr/local/bin/eg_backup.sh", timeout=300)
            text = out.read().decode(errors="replace").strip()
            etext = err.read().decode(errors="replace").strip()
            if out.channel.recv_exit_status() != 0:
                raise RuntimeError("服务器备份失败: " + (etext or text)[-500:])
            log(text.splitlines()[-1] if text else "服务器备份完成")

        sftp = client.open_sftp()
        files = [f.filename for f in sftp.listdir_attr(REMOTE_DIR)
                 if f.filename.startswith("eg-backup-") and f.filename.endswith(".tar.gz")]
        if not files:
            raise RuntimeError("服务器上没有找到备份文件")
        latest = sorted(files)[-1]
        remote_path = REMOTE_DIR + "/" + latest
        local_path = os.path.join(LOCAL_DIR, latest)
        sha_path = local_path + ".sha256"

        # 校验服务器上的 sha256
        with sftp.open(remote_path + ".sha256", "r") as f:
            expected = f.read().decode().split()[0].strip()

        if os.path.exists(local_path) and sha256_file(local_path) == expected:
            log(f"最新备份已是本地最新，跳过下载: {latest}")
        else:
            log(f"开始下载 {latest} ...")
            sftp.get(remote_path, local_path)
            actual = sha256_file(local_path)
            if actual != expected:
                os.remove(local_path)
                raise RuntimeError(f"SHA256 校验失败！期望 {expected}，实际 {actual}")
            with open(sha_path, "w", encoding="utf-8") as f:
                f.write(f"{expected}  {latest}\n")
            log(f"下载并校验通过: {latest} ({os.path.getsize(local_path) // 1024} KB)")

        # 清理本地旧备份
        locals_ = sorted(f for f in os.listdir(LOCAL_DIR) if f.startswith("eg-backup-"))
        for old in locals_[:-KEEP_LOCAL]:
            p = os.path.join(LOCAL_DIR, old)
            if os.path.isfile(p):
                os.remove(p)
                log(f"清理本地旧备份: {old}")
        sftp.close()
        log("备份完成")
    finally:
        client.close()


if __name__ == "__main__":
    try:
        main()
    except Exception as e:
        log("ERROR: " + str(e))
        sys.exit(1)
