import time
import zmail
import re
from dateutil.relativedelta import relativedelta
from datetime import datetime, timezone
import numpy as np
from EoMsgAPI import EoMsgAPI
from imap_tools import MailBox
import cv2
from loguru import logger
import os
import ssl
from dateutil import parser
import socks  # 🌟 新增
import socket # 🌟 新增
from yekephon import yeke
yeke = yeke()
# 获取当前项目的目录
project_dir = os.path.dirname(os.path.abspath(__file__))

# 定义日志文件的路径
log_file_path = os.path.join(project_dir, "app.log")
import easyocr

print("[ 系统 ] 正在加载 EasyOCR 神经网络模型...")
reader = easyocr.Reader(['en'], gpu=False, verbose=False)

# 添加一个文件处理器来记录日志
logger.add(log_file_path)
from geiTX import My531ApiClient
myc = My531ApiClient()
class getOpt:
    def extract_otp_from_image(self, image_path):
        """
        参考融合：施加三重视觉魔法 + 图像放大 + 纯数字白名单
        """
        img = cv2.imread(image_path)
        if img is None:
            return "错误: 无法读取本地图片"

        # 定位绿色的 "OTP" 箭头
        hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
        lower_green = np.array([40, 50, 50])
        upper_green = np.array([85, 255, 255])
        mask = cv2.inRange(hsv, lower_green, upper_green)

        contours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        if not contours:
            return "未定位到绿色的 OTP 箭头"

        largest_contour = max(contours, key=cv2.contourArea)
        x, y, w, h = cv2.boundingRect(largest_contour)

        # 裁剪出包含数字的区域 (使用放宽的裁剪边距，确保不漏掉最后一位)
        crop_x = max(0, x + int(w * 0.8))
        crop_y = max(0, y - int(h * 0.6))
        crop_w = min(img.shape[1] - crop_x, int(w * 4.0))
        crop_h = min(img.shape[0] - crop_y, int(h * 2.2))

        roi = img[crop_y:crop_y + crop_h, crop_x:crop_x + crop_w]
        if roi.size == 0:
            return "裁剪区域无效"

        cv2.imwrite("debug_1_roi_base.png", roi)

        # =====================================================================
        # 🌟 施加你的高级“多重视觉魔法” 🌟
        # =====================================================================

        # 魔法一：【图像超分】将切出来的 ROI 放大 2 倍，使用 CUBIC 插值让边缘平滑
        roi_large = cv2.resize(roi, (0, 0), fx=2.0, fy=2.0, interpolation=cv2.INTER_CUBIC)

        # 魔法二：【增强彩色图】调高对比度，压低背景
        enhanced_color = cv2.convertScaleAbs(roi_large, alpha=1.5, beta=-20)

        # 魔法三：【限制对比度自适应直方图均衡化 (CLAHE)】突出深色文字边缘
        gray = cv2.cvtColor(roi_large, cv2.COLOR_BGR2GRAY)
        clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))
        final_gray = clahe.apply(gray)

        # 魔法四：【自适应二值化】黑白分明图
        binary = cv2.adaptiveThreshold(gray, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C, cv2.THRESH_BINARY, 11, 2)

        # 将三张经过不同魔法清洗的图片转为字节流，准备送入神经网络
        _, buffer_color = cv2.imencode('.png', enhanced_color)
        _, buffer_gray = cv2.imencode('.png', final_gray)
        _, buffer_binary = cv2.imencode('.png', binary)

        # 🌟 施加神技：限制只认数字 '0123456789'，防止字符混淆
        res_color = reader.readtext(buffer_color.tobytes(), detail=0, allowlist='0123456789')
        res_gray = reader.readtext(buffer_gray.tobytes(), detail=0, allowlist='0123456789')
        res_binary = reader.readtext(buffer_binary.tobytes(), detail=0, allowlist='0123456789')

        # 将所有滤镜下看出来的所有数字合并成一个大熔炉文本
        all_found_text = "".join(res_color + res_gray + res_binary)
        print(f"[ 调试 ] 融合候选池数字碎片: '{all_found_text}'")

        # 使用正则表达式，从大熔炉里捞出所有连在一起的 6 位数字
        matches = re.findall(r'\d{6}', all_found_text)

        if matches:
            # 如果找到了，返回第一个匹配到的 6 位数
            return matches[0]

        # 如果没有完美的 6 位连号，尝试从全局文本里强行提取前 6 个数字片段作为兜底
        cleaned_digits = ''.join(filter(str.isdigit, all_found_text))
        if len(cleaned_digits) >= 6:
            return cleaned_digits[:6]

        return "未能识别出数字"

    def get_latest_captcha_via_zmail(self, email_address, password_or_code, cf):
        """
        同步获取邮箱验证码附件
        根据邮箱类型自动分发 zmail (网易) 或 imap-tools (海外) 处理逻辑
        【双渠道严格校验】：只处理最近 10 分钟的邮件 + 邮件指纹匹配
        """
        print(f"[ 系统 ] 正在连接邮箱，等待接收邮件: {email_address}...")
        time.sleep(5)  # 留一点时间让邮件到达
        socket.setdefaulttimeout(30)
        default_socket = socket.socket

        # ---------------- 分支 1：处理 163 和 126 邮箱 (使用 zmail) ----------------
        if email_address.endswith('@163.com') or email_address.endswith('@126.com'):
            print("[ ⚙️ ] 探测到网易邮箱，使用 zmail 协议")
            server = zmail.server(email_address, password_or_code)


            try:
                latest_mail = server.get_latest()
                if not latest_mail:
                    print("[ ❌ ] 邮箱为空，未获取到任何邮件")
                    return False

                # =================================================================
                # 🌟 新增：针对 zmail 的 10 分钟时间校验
                # =================================================================
                email_time_raw = latest_mail.get('date')
                if email_time_raw:
                    try:
                        # 💡 魔法 1：让 parser 连着尾部的 +0000 或 +0800 一起自动解析，生成“带时区”的时间对象
                        mail_date_aware = parser.parse(str(email_time_raw))

                        # 💡 魔法 2：既然邮件是带时区的，我们的对比标尺也必须用带时区的当前时间 (UTC)，减去 10 分钟
                        time_limit_aware = datetime.now(timezone.utc) - relativedelta(minutes=10)

                        # 两个带时区的时间进行对比，Python 底层会自动对齐，完美无视时区差！
                        if mail_date_aware < time_limit_aware:
                            # 打印时会自动把时区带上，方便你排查
                            print(f"[ 拦截 ] 网易最新邮件已过期 (带时区时间: {mail_date_aware})，非最近10分钟内。")
                            return False
                    except Exception as e:
                        print(f"[ 警告 ] Zmail 解析邮件时间失败，将跳过时间强校验: {e}")
                # =================================================================

                # 1. 核心指纹校验
                mail_subject = str(latest_mail.get('subject', '')).lower()
                mail_content = str(latest_mail.get('content_text', '')).lower() + str(
                    latest_mail.get('content_html', '')).lower()
                full_mail_text = mail_subject + mail_content

                if ("otp" not in full_mail_text) or ("vfs global" not in full_mail_text):
                    print(
                        f"[ 拦截 ] 最新邮件(主题: '{latest_mail.get('subject')}') 不满足业务要求。未包含 'OTP' 和 'VFS Global'。")
                    return False

                print(f"[ 安全 ] 校验通过！网易最新邮件满足指纹特征且在时间限制内。主题: {latest_mail.get('subject')}")

                # 2. 保存并提取附件
                save_dir = "./temp_attachments"
                if not os.path.exists(save_dir):
                    os.makedirs(save_dir)

                zmail.save_attachment(latest_mail, target_path=save_dir)

                for file_name in os.listdir(save_dir):
                    file_path = os.path.join(save_dir, file_name)
                    if os.path.isfile(file_path):
                        target_path = "test.png"
                        if os.path.exists(target_path):
                            os.remove(target_path)
                        os.rename(file_path, target_path)
                        os.rmdir(save_dir)
                        print(f"[ 系统 ] 成功从 zmail 目标邮件中提取验证码保存为 {target_path}")
                        return True

                print("[ 错误 ] 网易目标邮件中未找到图片附件")
                return False

            except Exception as e:
                print(f"[ 错误 ] Zmail 操作或校验失败: {e}")
                return False

        # ---------------- 分支 2：处理海外/其他邮箱 (使用 imap-tools) ----------------
        else:
            print("[ ⚙️ ] 探测到海外/其他邮箱，使用 imap-tools 协议")
            imap_server = "imap.rambler.ru"  # 默认 Rambler，有别的邮箱可自己写映射
            if cf is not None:

                print("[ ⚡ ] 正在强制拦截 Python 底层网络走 Clash (127.0.0.1:7897)...")
                socks.set_default_proxy(socks.SOCKS5, "127.0.0.1", 7897)
                socket.socket = socks.socksocket
                # 2. 构造忽略 EOF 错误的 SSL 上下文
                ssl_context = ssl.create_default_context()
                if hasattr(ssl, 'OP_IGNORE_UNEXPECTED_EOF'):
                    ssl_context.options |= ssl.OP_IGNORE_UNEXPECTED_EOF


            # =================================================================
            # 🌟 针对 imap-tools 的 10 分钟时间限制
            # =================================================================
            time_limit = datetime.now(timezone.utc) - relativedelta(minutes=10)

            folders_to_check = ['INBOX', 'Spam', '&BCEEPwQwBDw-']
            try:
                with MailBox(imap_server).login(email_address, password_or_code) as mailbox:
                    for folder in folders_to_check:
                        try:
                            mailbox.folder.set(folder)
                        except Exception:
                            continue  # 文件夹不存在直接跳过

                        # 倒序遍历最新 10 封邮件
                        for msg in mailbox.fetch(reverse=True, limit=10):
                            if msg.date >= time_limit:
                                mail_subject = str(msg.subject).lower()
                                mail_content = str(msg.text).lower() + str(msg.html).lower()
                                full_mail_text = mail_subject + mail_content

                                if ("otp" not in full_mail_text) or ("vfs global" not in full_mail_text):
                                    continue

                                print(
                                    f"[ 安全 ] 校验通过！最新邮件满足指纹特征且在时间限制内。位于 [{folder}], 主题: {msg.subject}")

                                if msg.attachments:
                                    target_path = "test.png"
                                    att = msg.attachments[0]

                                    if os.path.exists(target_path):
                                        os.remove(target_path)

                                    # 直接将二进制流写入本地
                                    with open(target_path, 'wb') as f:
                                        f.write(att.payload)

                                    print(f"[ 系统 ] 成功从 imap 目标邮件中提取验证码保存为 {target_path}")
                                    return True
                                else:
                                    print("[ 错误 ] 目标指纹邮件中未检测到任何附件")
                                    return False
                            else:
                                break  # 邮件早于10分钟了，跳出当前文件夹遍历，节省性能

                print("[ 错误 ] 未在收件箱或垃圾箱中找到最近 10 分钟内满足特征的验证码邮件")
                return False

            except Exception as e:
                print(f"[ 错误 ] imap-tools 操作或校验失败: {e}")
                socket.socket = default_socket
                print('开始走兜底获取方案')
                with MailBox(imap_server).login(email_address, password_or_code) as mailbox:
                    for folder in folders_to_check:
                        try:
                            mailbox.folder.set(folder)
                        except Exception:
                            continue  # 文件夹不存在直接跳过

                        # 倒序遍历最新 10 封邮件
                        for msg in mailbox.fetch(reverse=True, limit=10):
                            if msg.date >= time_limit:
                                mail_subject = str(msg.subject).lower()
                                mail_content = str(msg.text).lower() + str(msg.html).lower()
                                full_mail_text = mail_subject + mail_content

                                if ("otp" not in full_mail_text) or ("vfs global" not in full_mail_text):
                                    continue

                                print(
                                    f"[ 安全 ] 校验通过！最新邮件满足指纹特征且在时间限制内。位于 [{folder}], 主题: {msg.subject}")

                                if msg.attachments:
                                    target_path = "test.png"
                                    att = msg.attachments[0]

                                    if os.path.exists(target_path):
                                        os.remove(target_path)

                                    # 直接将二进制流写入本地
                                    with open(target_path, 'wb') as f:
                                        f.write(att.payload)

                                    print(f"[ 系统 ] 成功从 imap 目标邮件中提取验证码保存为 {target_path}")
                                    return True
                                else:
                                    print("[ 错误 ] 目标指纹邮件中未检测到任何附件")
                                    return False
                            else:
                                break  # 邮件早于10分钟了，跳出当前文件夹遍历，节省性能



            finally:
                # ==========================================
                # 4. 👇 核心还原操作（必须放在 finally 里）👇
                # ==========================================
                socket.socket = default_socket
                print("[ ⚙️ ] 代理 Socket 拦截已完美解除，恢复系统直连网络。")






    def get_italy(self, logUser, password, cf=None):

        # 2. 自动连接邮箱并下载图片
        success = self.get_latest_captcha_via_zmail(logUser, password, cf)

        # 3. 如果扒图成功，启动全新的多重过滤识别
        if success:
            print("[ 系统 ] 启动融合版多重魔法 OCR 识别...")
            otp_result = self.extract_otp_from_image("test.png")
            print(f"\n>>>> 自动化解析出的最终验证码是: {otp_result} <<<<\n")
            if len(otp_result) > 7:
                return None
            else:
                return otp_result
        return None
    def getPhoneOpt(self, phone, yekeflag):
        wariteTime = 15
        optflag = True
        if yekeflag:
            time.sleep(wariteTime)
            v = None
            # 登录
            login_result = yeke.login("chen13418886114", "Visa1288@")
            if "token" in login_result:
                token = login_result["token"]
                # 获取短信
                message_result = yeke.get_message(token, "758713", phone_num=phone)
                print("短信信息:", message_result)
                v = message_result['data'][0]['modle']
                print(v)
                time.sleep(5)
                # 释放号码
                free_result = yeke.free_mobile(token, "758713", phone_num=phone)
                print("释放号码结果:", free_result)

            match = re.search(r'(?<!\d)\d{6}(?!\d)', v)

            # 如果找到匹配的数字，将其转换为字符串并打印
            otp = match.group()
            print(otp)  # 输出: 675703
            return otp




        huaarrPhone = ['15807689116', '15347640426', '13413736287', '13413739436']
        if phone in huaarrPhone:
            optflag = False
            time.sleep(wariteTime)
            server = zmail.server('chen13418886334@163.com', 'OYWLDHFUDHAYGNYC')
            mail = server.get_latest()

            emailTime = mail.get('date')
            emailTime = str(emailTime).split('+')[0]
            print(emailTime)

            # 解析字符串为datetime对象
            date_time_obj = datetime.strptime(emailTime, '%Y-%m-%d %H:%M:%S')
            fiveMin = date_time_obj + relativedelta(minutes=20)
            print(fiveMin)
            current_time = datetime.now()
            print(current_time)

            if fiveMin < current_time:
                print('opt 过期了')
                return None


            count = 0
            for value in mail.values():
                if count == 0:
                    count = count + 1
                    for v in value:
                        match = re.search(r'(?<!\d)\d{6}(?!\d)', v)
                        if match:
                            verification_code = match.group()
                            return verification_code
                        else:
                            print("未找到验证码")
                            return None





        yun = ['13622382094', '15710782094', '13145839706', '15710842094', '15712062094']
        if phone in yun:
            optflag = False
            time.sleep(wariteTime)
            server = zmail.server('chen13418886114@163.com', 'QKXJSFNLTMJZWTQS')

            mail = server.get_latest()
            emailTime = mail.get('date')
            emailTime = str(emailTime).split('+')[0]
            print(emailTime)

            # 解析字符串为datetime对象
            date_time_obj = datetime.strptime(emailTime, '%Y-%m-%d %H:%M:%S')
            fiveMin = date_time_obj + relativedelta(minutes=20)
            print(fiveMin)
            current_time = datetime.now()
            print(current_time)

            if fiveMin < current_time:
                print('opt 过期了')
                return None


            count = 0
            for value in mail.values():
                if count == 0:
                    count = count + 1
                    for v in value:

                        match = re.search(r'(?<!\d)\d{6}(?!\d)', v)
                        if match:
                            verification_code = match.group()
                            return verification_code
                        else:
                            print("未找到验证码")
                            return None




        chuanglinPhone = ['15712056114', '15710796114', '13418886114', '15718476114', '18924638348']
        if phone in chuanglinPhone:
            optflag = False
            time.sleep(wariteTime)
            server = zmail.server('chen13418886444@163.com', 'CUNFXISEEYNZGLUR')
            mail = server.get_latest()

            emailTime = mail.get('date')
            emailTime = str(emailTime).split('+')[0]
            print(emailTime)

            # 解析字符串为datetime对象
            date_time_obj = datetime.strptime(emailTime, '%Y-%m-%d %H:%M:%S')
            fiveMin = date_time_obj + relativedelta(minutes=20)
            print(fiveMin)
            current_time = datetime.now()
            print(current_time)

            if fiveMin < current_time:
                print('opt 过期了')
                return None

            count = 0
            for value in mail.values():
                if count == 0:
                    count = count + 1
                    for v in value:

                        match = re.search(r'(?<!\d)\d{6}(?!\d)', v)
                        if match:
                            verification_code = match.group()
                            return verification_code
                        else:
                            print("未找到验证码")
                            return None

        api = EoMsgAPI()
        time.sleep(wariteTime)

        v = api.get_msg(phone=phone, key_word="VFS")
        # v = api.get_msg(phone=phone, key_word="威孚商务")
        print("Release Result:", api.release(phone=phone))

        match = re.search(r'(?<!\d)\d{6}(?!\d)', v)
        otp = None
        if match:
            otp = match.group()
            print("OTP:", otp)  # 输出: OTP: 775629
            if otp is not None:
                return otp
            else:
                print('进入到胡胡的获取验证码')
                id_num = 48482
                myc.login(username="chen13418886114", password="Visa1288@")
                time.sleep(1)
                myc.get_phone(id_num=id_num, phone=phone)
                time.sleep(1)
                get_msg_result = myc.get_msg(id_num=id_num, phone=phone)

                for i in range(5):
                    if '没有收到短信' in get_msg_result:
                        print('没有收到短信')
                        time.sleep(10)
                        get_msg_result = myc.get_msg(id_num=id_num, phone=phone)
                    elif get_msg_result == '':
                        print('没有收到短信1')
                        time.sleep(10)
                        get_msg_result = myc.get_msg(id_num=id_num, phone=phone)
                    else:
                        break
                myc.cancel(id_num=id_num, phone=phone)
                match = re.search(r'(?<!\d)\d{6}(?!\d)', get_msg_result)
                if match:
                    otp = match.group()
                    print("OTP:", otp)
                    return otp
                    # 这里后续可以加上其他卡商
                return None
        else:
            return None







if __name__ == '__main__':
    getOpt = getOpt()
    for i in range(1):
        time.sleep(1)
        # print(getOpt.get_italy('ouyangbo87921@163.com', 'HRRMXWWNLMrBEAXJ', 'cf'))
        print(getOpt.get_italy('yuyiya54983401@163.com', 'EVJMHpLPWYfgPe48', 'cf'))
        time.sleep(1)
    # opt = getOpt.getPhoneOpt('17692524247', False)
    # print(opt)
