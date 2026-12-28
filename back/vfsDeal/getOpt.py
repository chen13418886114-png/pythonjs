import time
import zmail
import re
from dateutil.relativedelta import relativedelta
from datetime import datetime

from EoMsgAPI import EoMsgAPI

from loguru import logger
import os
from yekephon import yeke
yeke = yeke()
# 获取当前项目的目录
project_dir = os.path.dirname(os.path.abspath(__file__))

# 定义日志文件的路径
log_file_path = os.path.join(project_dir, "app.log")

# 添加一个文件处理器来记录日志
import os
import cv2
import numpy as np
import warnings
import re
import zmail

warnings.filterwarnings("ignore")

# =====================================================================
# 1. 初始化 EasyOCR 引擎
# =====================================================================
import easyocr

print("[ 系统 ] 正在加载 EasyOCR 神经网络模型...")
reader = easyocr.Reader(['en'], gpu=False, verbose=False)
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
    def get_latest_captcha_via_zmail(self, email_address, password_or_code):
        """
        使用 Zmail 连接邮箱、下载最新邮件，并严格校验是否包含 'OTP' 和 'VFS Global'
        """
        print(f"[ 系统 ] 正在连接邮箱 {email_address}...")
        server = zmail.server(email_address, password_or_code)

        try:
            latest_mail = server.get_latest()

            # -----------------------------------------------------------------
            # 🌟 核心新增：邮件指纹校验 (必须同时包含 OTP 和 VFS Global)
            # -----------------------------------------------------------------
            # 1. 获取邮件主题和正文内容（统一转成字符串，并转为小写方便模糊匹配）
            mail_subject = str(latest_mail.get('subject', '')).lower()
            mail_content = str(latest_mail.get('content_text', '')).lower() + str(
                latest_mail.get('content_html', '')).lower()

            # 合并主题和正文，作为完整的检索文本
            full_mail_text = mail_subject + mail_content

            # 2. 严格的条件判断
            if ("otp" not in full_mail_text) or ("vfs global" not in full_mail_text):
                print(f"[ 拦截 ] 最新邮件(主题: '{latest_mail.get('subject')}') 不满足业务要求。")
                print("         原因：未同时包含关键词 'OTP' 和 'VFS Global'，已直接返回。")
                return False

            print(f"[ 安全 ] 校验通过！最新邮件满足指纹特征。主题: {latest_mail.get('subject')}")
            # -----------------------------------------------------------------

            # 校验通过后，再开始建立文件夹并保存附件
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
                    print(f"[ 系统 ] 成功从目标邮件中提取验证码保存为 test.png")
                    return True

            print("[ 错误 ] 目标邮件中未找到图片附件")
            return False

        except Exception as e:
            print(f"[ 错误 ] Zmail 操作或校验失败: {e}")
            return False
    def get_italy(self, logUser, password):

        # 2. 自动连接邮箱并下载图片
        success = self.get_latest_captcha_via_zmail(logUser, password)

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



        # haoGeArrPhone = ['13145839706']
        # if phone in haoGeArrPhone:
        #     optflag = False
        #     time.sleep(wariteTime)
        #     server = zmail.server('chen13418886224@163.com', 'CXZDLRJGDQTQRNOG')
        #     mail = server.get_latest()
        #     emailTime = mail.get('date')
        #     emailTime = str(emailTime).split('+')[0]
        #     print(emailTime)
        #
        #     # 解析字符串为datetime对象
        #     date_time_obj = datetime.strptime(emailTime, '%Y-%m-%d %H:%M:%S')
        #     fiveMin = date_time_obj + relativedelta(minutes=20)
        #     print(fiveMin)
        #     current_time = datetime.now()
        #     print(current_time)
        #
        #     if fiveMin < current_time:
        #         print('opt 过期了')
        #         return None
        #
        #
        #     count = 0
        #     for value in mail.values():
        #         if count == 0:
        #             count = count + 1
        #             for v in value:
        #
        #                 match = re.search(r'(?<!\d)\d{6}(?!\d)', v)
        #                 if match:
        #                     verification_code = match.group()
        #                     return verification_code
        #                 else:
        #                     print("未找到验证码")
        #                     return None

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

        api = EoMsgAPI(user="13692282825", password="vISA1288@")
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
    for i in range(5):
        time.sleep(1)
        print(getOpt.getPhoneOpt('17692524247', False))
    # opt = getOpt.getPhoneOpt('17692524247', False)
    # print(opt)
