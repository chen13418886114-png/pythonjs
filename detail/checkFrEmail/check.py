import os
import time
import socket
import socks
import zmail
from datetime import datetime, timedelta, timezone
from openpyxl import load_workbook
from imap_tools import MailBox
from dateutil import parser
from dateutil.relativedelta import relativedelta

# 导入你提供的第三方模块
from ClashProxyManager import ClashProxyManager
from thirdParty import thirdParty
from robbt import Robbit

# =================================================================
# 1. 强制接管底层代理参数
# =================================================================
# 请确保 7897 是你 Clash 的 Mixed 端口或 SOCKS5 端口
socks.set_default_proxy(socks.SOCKS5, "127.0.0.1", 7897, rdns=True)
socket.socket = socks.socksocket
# 设置全局网络超时时间，因为挂了代理，适当拉长防止误判
socket.setdefaulttimeout(30)

# =================================================================
# 2. 配置参数
# =================================================================
FILE_NAME = '邮箱列表.xlsx'  #
TARGET_SUBJECT = 'Instruction For Documents'  # [cite: 1]
START_HOUR = 10  # [cite: 1]
END_HOUR = 20  # [cite: 1]
# 微信报警 Webhook 地址 (从你的 thirdParty.py 中提取)
WECHAT_WEBHOOK = 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=c870b129-511e-4ba2-8a56-57fd99cdc799'  # [cite: 3]

# 初始化组件
tp = thirdParty()  # [cite: 1]
robbit = Robbit()
proxy_manager = ClashProxyManager()


def send_error_notice(account, error_msg):
    """提取发送异常微信提醒的公共方法"""
    noticeMessage = f"⚠️【邮箱巡检异常提醒】\n账号：{account}\n时间：{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n原因：{error_msg}"
    try:
        robbit.send_wechat_work_message(WECHAT_WEBHOOK, noticeMessage)
    except BaseException as wechat_err:
        print(f"   ❌ 微信告警发送失败: {wechat_err}")


def check_emails():
    print(f"\n[{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}] >>> 开启每日例行巡检...")

    try:
        wb = load_workbook(FILE_NAME, data_only=True)  # [cite: 1]
        sheet = wb.active  # [cite: 1]

        count = 0
        for row in sheet.iter_rows(min_row=1, values_only=True):  # [cite: 1]
            if not row or len(row) < 3:  # [cite: 1]
                continue

            account = str(row[1]).strip()  # [cite: 1]
            password = str(row[2]).strip()  # [cite: 1]

            if '@' not in account or account == 'None':  # [cite: 1]
                continue

            count += 1

            # --- 【核心修改 1】检查前先切换 Clash 代理节点 ---
            print(f"\n[{count}] 正在为账号 {account} 切换代理节点...")
            proxy_manager.switch_to_next_node()  # [cite: 2]
            time.sleep(2)  # 给代理切换留一点稳定时间

            print(f"[{count}] 正在检查: {account}...")

            try:
                # 统一计算时间标尺：最近 3 天
                now_time = datetime.now()
                three_days_ago = now_time - timedelta(days=3)  # [cite: 1]
                three_days_ago_utc = datetime.now(timezone.utc) - timedelta(days=3)

                # ==============================================================
                # 分支 1：处理 163 和 126 邮箱 (使用 zmail)
                # ==============================================================
                if account.endswith('@163.com') or account.endswith('@126.com'):
                    print("   [ ⚙️ ] 探测到网易邮箱，使用 zmail 协议")
                    server = zmail.server(account, password)  # [cite: 1]

                    stat = server.stat()  # [cite: 1]
                    total = stat[0]  # [cite: 1]

                    found = False
                    check_limit = max(0, total - 15)  # 检查最近的 15 封邮件[cite: 1]

                    for i in range(total, check_limit, -1):
                        mail = server.get_mail(i)  # [cite: 1]
                        m_date = mail.get('date')  # [cite: 1]

                        # 时间类型兼容性处理
                        if isinstance(m_date, datetime):  # [cite: 1]
                            if m_date.tzinfo is not None:  # [cite: 1]
                                m_date = m_date.replace(tzinfo=None)  # [cite: 1]
                        elif isinstance(m_date, str):
                            try:
                                m_date = parser.parse(m_date).replace(tzinfo=None)
                            except:
                                continue
                        else:
                            continue

                        if m_date < three_days_ago:  # [cite: 1]
                            break

                        subj = mail.get('subject', '')  # [cite: 1]
                        if TARGET_SUBJECT.lower() in subj.lower():  # [cite: 1]
                            print(f"   🚨【匹配成功】时间: {m_date} | 主题: {subj}")  # [cite: 1]
                            tp.reFixEmail(account)  # 调用你原有的补材料提醒[cite: 1]
                            found = True
                            break

                    if not found:
                        print(f"   - 近3天内无目标邮件")  # [cite: 1]

                # ==============================================================
                # 分支 2：处理海外/其他邮箱 (使用 imap-tools)
                # ==============================================================
                else:
                    print("   [ ⚙️ ] 探测到海外/其他邮箱，使用 imap-tools 协议")

                    # 你可以在这里配置不同后缀对应的 IMAP 服务器
                    imap_server = "imap.rambler.ru"
                    if account.endswith('@gmail.com'):
                        imap_server = "imap.gmail.com"
                    elif account.endswith('@outlook.com') or account.endswith('@hotmail.com'):
                        imap_server = "outlook.office365.com"

                    found = False
                    folders_to_check = ['INBOX', 'Spam', '&BCEEPwQwBDw-']

                    with MailBox(imap_server).login(account, password) as mailbox:
                        for folder in folders_to_check:
                            try:
                                mailbox.folder.set(folder)
                            except Exception:
                                continue

                            # 遍历最近的邮件
                            for msg in mailbox.fetch(reverse=True, limit=15):
                                # imap_tools 获取的时间是带时区的，我们用带时区的 3天前 进行对比
                                if msg.date >= three_days_ago_utc:
                                    subj = str(msg.subject).lower()
                                    if TARGET_SUBJECT.lower() in subj:
                                        print(f"   🚨【匹配成功】时间: {msg.date} | 主题: {msg.subject} | 目录: {folder}")
                                        tp.reFixEmail(account)
                                        found = True
                                        break
                                else:
                                    break  # 超过三天，直接跳过当前目录的后续邮件

                            if found:
                                break

                    if not found:
                        print(f"   - 近3天内无目标邮件")

            # --- 【核心修改 2】捕获登录异常并发送微信通知 ---
            except Exception as e:
                error_msg = str(e)
                print(f"   ❌ 访问异常: {error_msg}")  # [cite: 1]
                send_error_notice(account, error_msg)

            time.sleep(30)  # [cite: 1]

        print(f"\n[{datetime.now().strftime('%H:%M:%S')}] 全量账号检查完毕。")  # [cite: 1]

    except Exception as e:
        print(f"❌ 读取 Excel 失败: {e}")  # [cite: 1]


if __name__ == '__main__':
    print(f"程序启动。监控目标：每日 {START_HOUR}:00 - {END_HOUR}:00 之间执行一次查询。")  # [cite: 1]
    last_run_date = None  # [cite: 1]

    while True:
        now = datetime.now()  # [cite: 1]
        current_date = now.date()  # [cite: 1]

        if START_HOUR <= now.hour < END_HOUR and last_run_date != current_date:  # [cite: 1]
            check_emails()  # [cite: 1]
            last_run_date = current_date  # [cite: 1]
            print(f"今日任务已完成。程序将进入待命状态，直到明天早上 {START_HOUR} 点。")  # [cite: 1]

        if last_run_date == current_date:  # [cite: 1]
            time.sleep(1800)  # [cite: 1]
        else:
            time.sleep(60)  # [cite: 1]