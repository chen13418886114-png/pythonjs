import os
from imap_tools import MailBox, AND

# ================= 配置信息 =================
IMAP_SERVER = 'imap.rambler.ru'  # Rambler 的 IMAP 服务器地址
# EMAIL_ACCOUNT ='trofim_c_86237709@rambler.ru'
# EMAIL_PASSWORD = 'u9yL5bEnJV30nXcoAv'
EMAIL_ACCOUNT ='skkwjabdsp@rambler.ru'
EMAIL_PASSWORD = '3125262cTJpUV'
SAVE_DIRECTORY = './downloaded_pdfs'
# ============================================



def download_pdf_attachments():
    # 确保保存目录存在
    if not os.path.exists(SAVE_DIRECTORY):
        os.makedirs(SAVE_DIRECTORY)
        print(f"创建目录: {SAVE_DIRECTORY}")

    print("正在连接到邮箱...")
    try:
        folders_to_check = ['INBOX', 'Spam', '&BCEEPwQwBDw-']
        # 使用 context manager (with语句) 可以确保完成后自动关闭连接
        with MailBox(IMAP_SERVER).login(EMAIL_ACCOUNT, EMAIL_PASSWORD, initial_folder='INBOX') as mailbox:

            print("登录成功，正在检索邮件...")

            # 这里的 fetch 可以加入过滤条件，例如只看未读邮件：AND(seen=False)
            # limit=10 表示只检查最新的 10 封邮件，避免遍历整个邮箱耗时过长
            for msg in mailbox.fetch(limit=20, reverse=True):

                # 遍历每封邮件的所有附件
                for att in msg.attachments:

                    # 检查附件名是否以 .pdf 结尾（忽略大小写）
                    if att.filename.lower().endswith('.pdf'):
                        # 拼接完整的文件保存路径
                        file_path = os.path.join(SAVE_DIRECTORY, att.filename)

                        # 使用 'wb' (写入二进制) 模式保存 PDF 文件
                        with open(file_path, 'wb') as f:
                            f.write(att.payload)

                        print(f"成功下载: {att.filename} (来自: {msg.subject})")

    except Exception as e:
        print(f"发生错误: {e}")


if __name__ == "__main__":
    download_pdf_attachments()