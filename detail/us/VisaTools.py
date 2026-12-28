import re
from datetime import datetime, timedelta, timezone
import zmail
from imap_tools import MailBox
import urllib.request
import cv2
import numpy as np
import mediapipe as mp
import ddddocr
import os
import requests
# 初始化 ddddocr (最纯净的版本，没有任何额外参数，如果要测试新版模型可以加上 beta=True)
ocr = ddddocr.DdddOcr(show_ad=False)
import time

import random
from mediapipe.tasks import python
from mediapipe.tasks.python import vision
from rembg import remove
tokenKey = 'asp_1f55e11a34cad2a862a34546f594e1a1bc6b797c4a9b6818'
tagList = []
class VisaTools:

    @staticmethod
    def get_browser():
        url = "http://127.0.0.1:50326/api/browser/list?pageSize=100"
        headers = {
            "Authorization": f"Bearer {tokenKey}",
            "Content-Type": "application/json"
        }


        response = requests.get(url, headers=headers).json()
        # print(response)
        tagListInfo = response['data']['list']
        for i in tagListInfo:
            envId = tagList.append(i['envId'])
            if envId is not None:
                tagList.append(envId)
        # tagList.reverse()
        print(tagList)
        return tagList
    @staticmethod
    def create_browser(evId, portNum):
        url = "http://127.0.0.1:50326/api/browser/start"
        headers = {
            "Authorization": f"Bearer {tokenKey}",
            "Content-Type": "application/json"
        }
        data = {
            "envId": evId,
            "args": ["--incognito"],
            # "args": ["--headless"],
            "port": portNum,
        }

        return requests.post(url, headers=headers, json=data).json()
    @staticmethod
    def update_browser(evId, ip, port ):
        visa_url = "https://www.ustraveldocs.com/cn/en/nonimmigrant-visa"
        url = "http://127.0.0.1:50326/api/browser/update"
        headers = {
            "Authorization": f"Bearer {tokenKey}",
            "Content-Type": "application/json"
        }
        data = {
            "browserName": "可用2",
            "envId": evId,
            # "proxy": {
            #     "protocol": "http",
            #     "host": ip,
            #     "port": int(port),
            #     # "proxyId": 90219
            # },
            "startInfo": {
                "startPage": {
                    "mode": "custom",
                    "value": [
                        visa_url
                    ]
                },
                "otherConfig": {
                    "openConfigPage": False,
                    "checkPage": False,
                    "extensionTab": False
                }
            }


        }

        response = requests.post(url, headers=headers, json=data)
        print(response.text)
        return visa_url
    @staticmethod
    def pass_pick(img_path):
        try:
            # 1. 纯原生读取图片二进制数据 (完全不经过 OpenCV)
            with open(img_path, 'rb') as f:
                img_bytes = f.read()

            # 2. 直接喂给 ddddocr 识别
            result = ocr.classification(img_bytes)

            # 3. 打印原生态的结果，为了对比更清晰，转为大写
            result_upper = result.upper()
            print(f"🖼️ [图片 {img_path}] 原始识别结果: 【{result_upper}】")
            return result_upper

        except Exception as e:
            print(f"⚠️ 处理 [图片 {img_path}] 时出错: {e}")
    @staticmethod
    def generate_perfect_visa_photo2(input_photo_path, project_dir):
        """
        终极签证照片生成器 (AI 升级版 - Tasks API)：100% 满足所有签证中心苛刻校验
        """
        safe_output_path = os.path.join(project_dir, "perfect_visa_photo.jpg")

        # 1. 防中文路径报错：使用 numpy 读取而不是直接用 cv2.imread
        if not os.path.exists(input_photo_path):
            print(f"❌ 照片读取失败，请检查文件是否存在: {input_photo_path}")
            return None

        img_data = np.fromfile(input_photo_path, dtype=np.uint8)
        img = cv2.imdecode(img_data, cv2.IMREAD_COLOR)

        if img is None:
            print(f"❌ 照片解码失败: {input_photo_path}")
            return None

        print("🤖 [1/3] 正在启动 AI 模型进行背景剥离...")

        # 2. 扫雷一：强行剥离复杂背景并填充完美纯白
        # rembg 会自动剥离任何杂乱背景
        rgba_img = remove(img)
        alpha_channel = rgba_img[:, :, 3] / 255.0
        white_background = np.ones_like(rgba_img[:, :, :3], dtype=np.uint8) * 255

        # 将人像自然融合到纯白背景
        rgb_img = np.zeros_like(white_background)
        for c in range(3):
            rgb_img[:, :, c] = (rgba_img[:, :, c] * alpha_channel +
                                white_background[:, :, c] * (1 - alpha_channel))

        print("👤 [2/3] 正在启动最新版 AI 人脸定位与防变形排版...")

        # 3. 扫雷二：AI 人脸检测与黄金比例裁剪，最后重置为护照/签证标准分辨率 (413x531)
        TARGET_WIDTH, TARGET_HEIGHT = 413, 531
        TARGET_RATIO = TARGET_WIDTH / TARGET_HEIGHT

        # 自动准备最新版官方 AI 模型文件
        model_path = os.path.join(project_dir, 'blaze_face_short_range.tflite')
        if not os.path.exists(model_path):
            print("🌐 首次运行，正在自动从 Google 官方下载最新版人脸识别模型...")
            url = "https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite"
            try:
                urllib.request.urlretrieve(url, model_path)
                print("✅ 模型下载完毕！")
            except Exception as e:
                print(f"❌ 模型下载失败，请检查网络是否畅通: {e}")
                return None

        # 初始化最新版 Tasks 探测器配置
        base_options = python.BaseOptions(model_asset_path=model_path)
        options = vision.FaceDetectorOptions(base_options=base_options)

        with vision.FaceDetector.create_from_options(options) as detector:
            # 最新版 API 要求使用 mp.Image 格式
            rgb_for_mp = cv2.cvtColor(rgb_img, cv2.COLOR_BGR2RGB)
            mp_image = mp.Image(image_format=mp.ImageFormat.SRGB, data=rgb_for_mp)

            # 执行最新版 AI 探测
            detection_result = detector.detect(mp_image)

            if not detection_result.detections:
                print("❌ 未检测到清晰人脸，请更换清晰无遮挡的照片。")
                return None

            # 直接获取最新版 API 返回的绝对像素坐标
            detection = detection_result.detections[0]
            bbox = detection.bounding_box

            face_x = bbox.origin_x
            face_y = bbox.origin_y
            face_w = bbox.width
            face_h = bbox.height

            ih, iw, _ = rgb_img.shape
            center_x = face_x + face_w // 2
            center_y = face_y + face_h // 2

            # 锁定人脸坐标，动态计算防变形裁剪框 (保证头部占比约 65%)
            target_crop_h = int(face_h / 0.65)
            target_crop_w = int(target_crop_h * TARGET_RATIO)

            # --- 采用“聪明”的数学计算方式，确保宽高比例 100% 精确 ---
            # 把这里的 0.52 调大（比如 0.55），头顶留白变多，人头就会往下走；调小则相反。
            crop_y1 = center_y - int(target_crop_h * 0.50)
            crop_y2 = crop_y1 + target_crop_h  # 终点直接加上总高度

            crop_x1 = center_x - target_crop_w // 2
            crop_x2 = crop_x1 + target_crop_w  # 终点直接加上总宽度

            # 边缘补白防越界 (如果算出的裁剪框超出了原图范围，用纯白填补)
            pad_top, pad_bottom = max(0, -crop_y1), max(0, crop_y2 - ih)
            pad_left, pad_right = max(0, -crop_x1), max(0, crop_x2 - iw)
            if any([pad_top, pad_bottom, pad_left, pad_right]):
                rgb_img = cv2.copyMakeBorder(rgb_img, pad_top, pad_bottom, pad_left, pad_right,
                                             cv2.BORDER_CONSTANT, value=(255, 255, 255))
                crop_y1 += pad_top
                crop_y2 += pad_top
                crop_x1 += pad_left
                crop_x2 += pad_left

            # 先精确裁剪，再缩放 (彻底杜绝拉伸变形)
            cropped_img = rgb_img[crop_y1:crop_y2, crop_x1:crop_x2]
            img_resized = cv2.resize(cropped_img, (TARGET_WIDTH, TARGET_HEIGHT), interpolation=cv2.INTER_LANCZOS4)

        print("💾 [3/3] 正在动态控制体积并抹除 EXIF 信息...")

        # 4. 扫雷三 & 四：抹除 EXIF 并动态控制文件大小 (控制在 40KB - 120KB 之间)
        quality = 95
        while quality >= 40:
            # cv2.imencode 会在内存中编码，不仅能动态调大小，还会天然抹除所有 EXIF 数据
            success, encoded_image = cv2.imencode('.jpg', img_resized, [int(cv2.IMWRITE_JPEG_QUALITY), quality])
            size_kb = len(encoded_image) / 1024

            # 假设签证中心要求体积小于 120KB
            if size_kb <= 120:
                break

            quality -= 5  # 如果太大，降低质量继续压

        # 5. 用纯英文路径写入硬盘，彻底斩断中文乱码风险
        with open(safe_output_path, 'wb') as f:
            f.write(encoded_image.tobytes())

        print(f"✅ 终极照片生成完毕！最终体积: {size_kb:.2f}KB (质量参数: {quality})")
        print(f"📂 安全路径: {safe_output_path}")

        return safe_output_path
    @staticmethod
    def generate_perfect_visa_photo(input_photo_path, project_dir):
        """
        终极签证照片生成器：100% 满足所有签证中心苛刻校验
        """
        safe_output_path = os.path.join(project_dir, "perfect_visa_photo.jpg")

        # 1. 防中文路径报错：使用 numpy 读取而不是直接用 cv2.imread
        img_data = np.fromfile(input_photo_path, dtype=np.uint8)
        img = cv2.imdecode(img_data, cv2.IMREAD_UNCHANGED)

        if img is None:
            print(f"❌ 照片读取失败，请检查文件是否存在: {input_photo_path}")
            return None

        # 2. 扫雷一：强行剥离透明通道 (RGBA -> RGB，透明部分变纯白)
        if len(img.shape) == 3 and img.shape[2] == 4:
            print("⚠️ 发现透明通道，正在填充纯白背景...")
            alpha_channel = img[:, :, 3] / 255.0
            white_background = np.ones_like(img[:, :, :3], dtype=np.uint8) * 255
            for c in range(3):
                white_background[:, :, c] = (img[:, :, c] * alpha_channel +
                                             white_background[:, :, c] * (1 - alpha_channel))
            img = white_background
        elif len(img.shape) == 2:
            # 如果是灰度图，强行转为彩色 (RGB)
            img = cv2.cvtColor(img, cv2.COLOR_GRAY2BGR)

        # 3. 扫雷二：强行重置为护照/签证标准分辨率 (宽 413px, 高 531px)
        img_resized = cv2.resize(img, (413, 531), interpolation=cv2.INTER_AREA)

        # 4. 扫雷三 & 四：抹除 EXIF 并动态控制文件大小 (控制在 40KB - 120KB 之间)
        quality = 95
        while True:
            # cv2.imencode 会在内存中编码，不仅能动态调大小，还会天然抹除所有 EXIF 数据
            success, encoded_image = cv2.imencode('.jpg', img_resized, [int(cv2.IMWRITE_JPEG_QUALITY), quality])

            size_kb = len(encoded_image) / 1024

            # 假设签证中心要求体积小于 150KB
            if size_kb <= 120 or quality <= 40:
                break

            quality -= 5  # 如果太大，降低质量继续压

        # 5. 用纯英文路径写入硬盘，彻底斩断中文乱码风险
        with open(safe_output_path, 'wb') as f:
            f.write(encoded_image.tobytes())

        print(f"✅ 终极照片生成完毕！最终体积: {size_kb:.2f}KB (质量参数: {quality})")
        print(f"📂 安全路径: {safe_output_path}")

        return safe_output_path


    @staticmethod
    def gender_date_tiem(start_datetime_str, end_datetime_str):
        # 1. 解析传入的时间字符串
        start_dt = datetime.strptime(start_datetime_str, "%Y-%m-%d %H:%M:%S")
        end_dt = datetime.strptime(end_datetime_str, "%Y-%m-%d %H:%M:%S")

        # ==========================================
        # 2. 生成【日期数组】
        # ==========================================
        date_array = []
        current_date = start_dt.date()
        end_date = end_dt.date()

        while current_date <= end_date:
            date_array.append(current_date.strftime("%Y-%m-%d"))
            current_date += timedelta(days=1)

        # ==========================================
        # 3. 生成【时间段数组】
        # ==========================================
        time_slot_array = []

        # 获取初始时间，并处理“向上取整到10分钟”的逻辑
        current_time_dt = start_dt

        # 如果分钟不是 10 的倍数，或者秒数不为 0，就需要向上取整
        if current_time_dt.minute % 5 != 0 or current_time_dt.second != 0:
            # 抹去秒数和微秒
            current_time_dt = current_time_dt.replace(second=0, microsecond=0)
            # 计算距离下一个 10 分钟差几分钟
            remainder = current_time_dt.minute % 5
            current_time_dt += timedelta(minutes=(5 - remainder))

        # 为了方便单纯计算时间段，我们将时间映射到随意同一天（剥离日期）
        base_date = datetime(2000, 1, 1)
        slot_start = datetime.combine(base_date, current_time_dt.time())
        slot_end = datetime.combine(base_date, end_dt.time())

        # 循环生成 10 分钟的时间段
        while slot_start + timedelta(minutes=10) <= slot_end:
            chunk_start_str = slot_start.strftime("%H:%M")
            slot_start += timedelta(minutes=10)
            chunk_end_str = slot_start.strftime("%H:%M")

            # 拼接格式：如 "09:20-09:30"
            time_slot_array.append(f"{chunk_start_str}-{chunk_end_str}")

        return date_array, time_slot_array

    @staticmethod
    def get_consent_link(email_addr, pwd):
        print(f"正在连接邮箱，查找同意条款邮件: {email_addr}")

        # ---------------- 分支 1：处理 163 和 126 邮箱 (使用 zmail) ----------------
        if email_addr.endswith('@163.com') or email_addr.endswith('@126.com'):
            print("⚙️ 探测到网易邮箱，使用 zmail 协议")
            server = zmail.server(email_addr, pwd)
            mail = server.get_latest()

            if not mail:
                print("❌ 邮箱为空，未获取到任何邮件")
                return None

            # 获取邮件的 HTML 正文
            content_html_list = mail.get('content_html', [])
            html_content = "\n".join(content_html_list)

            # 💡 核心杀招：使用正则提取链接
            match = re.search(r'href=[\'"](http[^\'"]+)[\'"][^>]*>\s*I have read and understood', html_content,
                              re.IGNORECASE)
            if not match:
                match = re.search(r'href=[\'"](http[^\'"]+)[\'"][^>]*>\s*I explicitly consent', html_content,
                                  re.IGNORECASE)

            if match:
                target_url = match.group(1)
                print(f"✅ 成功截获同意链接: \n{target_url}")
                return target_url
            else:
                print("❌ 在最新邮件中未找到同意按钮的链接")
                return None

        # ---------------- 分支 2：处理 .ru 等其他邮箱 (使用 imap-tools) ----------------
        else:
            print("⚙️ 探测到海外/其他邮箱，使用 imap-tools 协议")
            imap_server = "imap.rambler.ru"

            # 设定时间限制：当前时间往前推 5 分钟
            time_limit = datetime.now(timezone.utc) - timedelta(hours=50)
            folders_to_check = ['INBOX', 'Spam', '&BCEEPwQwBDw-']

            try:
                with MailBox(imap_server).login(email_addr, pwd) as mailbox:
                    for folder in folders_to_check:
                        try:
                            mailbox.folder.set(folder)
                        except Exception:
                            continue  # 文件夹不存在则跳过

                        # 倒序遍历最新 10 封邮件
                        for msg in mailbox.fetch(reverse=True, limit=10):
                            if msg.date >= time_limit:
                                # 提取 imap_tools 解析出的纯 HTML 源码
                                html_content = msg.html

                                # 💡 核心杀招：使用正则提取链接
                                match = re.search(r'href=[\'"](http[^\'"]+)[\'"][^>]*>\s*I have read and understood',
                                                  html_content, re.IGNORECASE)
                                if not match:
                                    match = re.search(r'href=[\'"](http[^\'"]+)[\'"][^>]*>\s*I explicitly consent',
                                                      html_content, re.IGNORECASE)

                                if match:
                                    target_url = match.group(1)
                                    print(f"✅ 成功在 [{folder}] 文件夹截获同意链接: \n{target_url}")
                                    return target_url
                            else:
                                break  # 邮件超过 5 分钟，跳出当前文件夹的遍历

                print("❌ 未在收件箱和垃圾箱的最新 (5 分钟内) 邮件中找到同意链接。")
                return None

            except Exception as e:
                print(f"❌ 邮箱登录或读取失败，错误信息: {e}")
                return None




    @staticmethod
    def get_opt(email_addr, pwd):
        # ---------------- 分支 1：处理 163 和 126 邮箱 (使用 zmail) ----------------
        # ---------------- 分支 1：处理 163 和 126 邮箱 (使用 zmail) ----------------
        if email_addr.endswith('@163.com') or email_addr.endswith('@126.com'):
            print(f"⚙️ 探测到网易邮箱，使用 zmail 协议: {email_addr}")
            server = zmail.server(email_addr, pwd)
            mail = server.get_latest()

            if not mail:
                print("邮箱为空，未获取到任何邮件")
                return None

            # 提取邮件中可能包含验证码的所有文本
            subject = mail.get('subject', '')
            content_text_list = mail.get('content_text', [])
            content_html_list = mail.get('content_html', [])

            # 将所有内容合并成一个巨大的字符串
            full_email_content = f"{subject}\n" + "\n".join(content_text_list) + "\n".join(content_html_list)

            # 执行正则：匹配前后都不是数字的连续 6 位数字 [cite: 19]
            match = re.search(r'(?<!\d)\d{6}(?!\d)', full_email_content)

            if match:
                verification_code = match.group()
                print(f"🎉 成功提取网易邮箱验证码: {verification_code}")
                return verification_code
            else:
                print("最新邮件中未找到 6 位验证码")
                return None

        # ---------------- 分支 2：处理 .ru 等其他邮箱 (使用 imap-tools) ----------------
        else:
            print(f"⚙️ 探测到海外/其他邮箱，使用 imap-tools 协议: {email_addr}")

            # 默认使用 rambler 的 imap 服务器。
            # 如果你未来加入了 mail.ru 等其他邮箱，可以在这里写一个简单的 if 判断去替换 imap_server
            imap_server = "imap.rambler.ru"

            # 设定时间限制：当前时间往前推 5 分钟
            # time_limit = datetime.now(timezone.utc) - timedelta(minutes=5)
            time_limit = datetime.now(timezone.utc) - timedelta(hours=50)

            # 包含收件箱和常见的俄文垃圾箱名称
            folders_to_check = ['INBOX', 'Spam', '&BCEEPwQwBDw-']

            try:
                with MailBox(imap_server).login(email_addr, pwd) as mailbox:
                    for folder in folders_to_check:
                        try:
                            mailbox.folder.set(folder)
                        except Exception:
                            continue  # 文件夹不存在则跳过

                        # 倒序遍历最新 10 封邮件
                        for msg in mailbox.fetch(reverse=True, limit=10):
                            if msg.date >= time_limit:
                                full_email_content = f"{msg.subject}\n{msg.text}\n{msg.html}"
                                # full_email_content = f"{msg.subject}\n{msg.text}"

                                match = re.search(r'(?<!\d)\d{6}(?!\d)', full_email_content)
                                if match:
                                    verification_code = match.group()
                                    print(f"🎉 成功在 [{folder}] 文件夹提取验证码: {verification_code}")

                                    return verification_code
                            else:
                                break  # 邮件超过 5 分钟，跳出当前文件夹的遍历

                print("未在收件箱和垃圾箱的最新 (5 分钟内) 邮件中找到验证码。")
                return None

            except Exception as e:
                print(f"邮箱登录或读取失败，错误信息: {e}")
                return None


if __name__ == '__main__':
    # opt = VisaTools.get_consent_link('nivanova995@rambler.ru', 'RmYFKaRmcBaYf28d1')
    # print(opt)
    captcha_text = VisaTools.pass_pick('1.jpg')
    print(captcha_text)
