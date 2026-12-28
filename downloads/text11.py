import os
from datetime import datetime, timedelta
import zmail

# ================= 配置信息 =================
EMAIL_ACCOUNT = 'dpumiw31@163.com'  # 163邮箱账号
EMAIL_PASSWORD = 'PVNNMWPSTTLAVTFU'  # 163邮箱授权码 (请勿使用网页登录密码)
SAVE_DIRECTORY = '.'  # 设置为当前目录


# ============================================

def download_pdf_attachments():
    # 获取 10 天前的日期字符串，zmail 需要 'YYYY-MM-DD' 格式
    ten_days_ago = datetime.now() - timedelta(days=10)
    start_time_str = ten_days_ago.strftime('%Y-%m-%d')

    print("正在连接到 163 邮箱...")
    try:
        # zmail 已经内置了 163 的服务器配置，直接传账号密码即可登录
        server = zmail.server(EMAIL_ACCOUNT, EMAIL_PASSWORD)
        print("登录成功！")

        print(f"\n---> 正在检索收件箱 (起始时间: {start_time_str} 至今的邮件)...")
        # 获取指定日期之后的所有邮件 (zmail 基于 POP3，只能获取收件箱邮件)
        mails = server.get_mails(start_time=start_time_str)

        if not mails:
            print("近10天内没有找到任何邮件。")
            return

        # 倒序遍历（从最新到最旧）
        for msg in reversed(mails):
            # zmail 将附件解析为一个列表，格式为: [(文件名, 字节内容), ...]
            attachments = msg.get('attachments', [])
            if not attachments:
                continue

            for att in attachments:
                filename = att[0]
                payload = att[1]

                if filename.lower().endswith('.pdf'):
                    file_path = os.path.join(SAVE_DIRECTORY, filename)

                    # 写入二进制文件
                    with open(file_path, 'wb') as f:
                        f.write(payload)

                    # zmail 获取的主题和日期
                    subject = msg.get('subject', '无主题')
                    date_str = msg.get('date', '未知时间')
                    print(f"成功下载: {filename} (来自: {subject} | 日期: {date_str})")

    except Exception as e:
        print(f"发生致命错误: {e}")


if __name__ == "__main__":
    if not os.path.exists(SAVE_DIRECTORY):
        os.makedirs(SAVE_DIRECTORY)
    download_pdf_attachments()