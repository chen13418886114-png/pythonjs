#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
easy-good.com 邮件查询 —— 运行一次，直接输出最近 N 天全部邮件，然后退出

依赖：pip install paramiko（easy_good_mail.py 需要）

用法：
    python mail_api.py                    # 按 DEFAULT_DAYS 查询，打印 JSON
    python mail_api.py --days 30          # 临时指定最近 30 天
    python mail_api.py --out result.json  # 同时保存到文件（定时任务用）

每天定时任务（Windows 任务计划程序）直接指向本脚本即可，跑完自动退出，
不会常驻占用进程。

注意：本文件通过 easy_good_mail.py 读取服务器凭据，请勿外发。
"""
import argparse
import json
import os
import sys

import easy_good_mail as mail

# ==================== 配置（改这里即可） ====================
DEFAULT_DAYS = 7   # 默认查询最近多少天邮件（运行时 --days 可临时覆盖）
# ==========================================================


def main():
    ap = argparse.ArgumentParser(description="查询最近 N 天全部邮件并输出 JSON")
    ap.add_argument("--days", type=float, default=DEFAULT_DAYS,
                    help=f"最近多少天，默认 {DEFAULT_DAYS}（可传小数如 0.5）")
    ap.add_argument("--out", type=str, help="可选：把结果同时写入指定 JSON 文件")
    args = ap.parse_args()

    if args.days <= 0:
        print("ERROR: days 必须大于 0", file=sys.stderr)
        sys.exit(1)

    mails = mail.query_recent_mail(days=args.days)
    result = {"days": args.days, "count": len(mails), "mails": mails}
    text = json.dumps(result, ensure_ascii=False, indent=2)
    print(text)

    if args.out:
        out_path = os.path.abspath(args.out)
        with open(out_path, "w", encoding="utf-8") as f:
            f.write(text)
        print(f"\n已保存到: {out_path}", file=sys.stderr)


if __name__ == "__main__":
    main()
