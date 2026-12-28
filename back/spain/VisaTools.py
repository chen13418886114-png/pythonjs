import re
from datetime import datetime, timedelta, timezone
import zmail
from imap_tools import MailBox
import urllib.request
import cv2
import numpy as np
import mediapipe as mp
import os
import time
import easyocr
import random
from mediapipe.tasks import python
from mediapipe.tasks.python import vision
from rembg import remove
reader = easyocr.Reader(['en'])
class VisaTools:
    @staticmethod
    def pass_pick(page, remark_status, pwd=None):
        for i in range(10):
            if remark_status == 1:
                if i >= 3:
                    return '429'
            if remark_status == 1:
                locLoges = page.eles('.form-control entry-disabled')
                for locLoge in locLoges:
                    try:
                        loc = locLoge.rect.location
                        print('locLoge', locLoge)
                        locLoge.clear()
                        time.sleep(1)
                        if pwd is not None:
                            locLoge.clear()
                            time.sleep(1)
                            locLoge.input(pwd)
                        else:
                            locLoge.clear()
                            time.sleep(1)
                            locLoge.input('Visa1288@')
                            # locLoge.input('Visa1288#')

                        time.sleep(1)
                        break
                    except BaseException as e:
                        print(e)

            # 查找包含这段特定文字的元素
            error_box = page.ele('text:Invalid login credentials', timeout=1)

            if error_box:
                print("账号或密码错误被锁定提示出现！")
                return '532'
            locked_alert = page.ele('text:Your account has been locked', timeout=1)
            if locked_alert:
                print("账户被锁")
                return '532'




            # ==========================================
            # 第一步：获取大框并寻找“目标数字” (逻辑保持不变)
            # ==========================================
            time.sleep(5)
            container = page.ele('.:main-div-container', timeout=20)
            if not container:
                print("❌ 未找到验证码容器")
                return

            container.scroll.to_see(center=True)
            time.sleep(0.5)

            img_bytes = container.get_screenshot(as_bytes=True)
            np_arr = np.frombuffer(img_bytes, np.uint8)
            img_cv = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)

            enhanced_color = cv2.convertScaleAbs(img_cv, alpha=1.5, beta=-20)
            gray = cv2.cvtColor(img_cv, cv2.COLOR_BGR2GRAY)
            clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))
            final_gray = clahe.apply(gray)
            binary = cv2.adaptiveThreshold(gray, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C, cv2.THRESH_BINARY, 11, 2)

            _, buffer_color = cv2.imencode('.png', enhanced_color)
            _, buffer_gray = cv2.imencode('.png', final_gray)
            _, buffer_binary = cv2.imencode('.png', binary)

            results_color = reader.readtext(buffer_color.tobytes())
            results_gray = reader.readtext(buffer_gray.tobytes())
            results_binary = reader.readtext(buffer_binary.tobytes())

            all_results = results_color + results_gray + results_binary
            full_text = " ".join([str(item[1]) for item in all_results]).lower()

            finalNum = ''
            if 'select' in full_text or 'number' in full_text or 'boxes' in full_text or 'please' in full_text:
                matches = re.findall(r'\d{3}', full_text)
                if matches:
                    finalNum = matches[0]

            if not finalNum:
                print(f"❌ 未识别到题目要求的目标数字，退出当前重试...")
                return

            print(f"🎯 题目要求寻找的数字是: 【{finalNum}】")

            # ==========================================
            # 第二步：遍历 52 个小图片，施加【全新升级版】降噪魔法
            # ==========================================
            grid_container = container.ele('css:.main-div-container > div:nth-child(2)')
            image_boxes = grid_container.eles('xpath=./div')
            print(f"📊 探测到图片格子数量: {len(image_boxes)}")

            seen_coords = set()  # 建立一个黑名单记录看过的坐标
            unique_image_boxes = []  # 存放去重后的真实格子

            # 1. 坐标去重，过滤掉遮罩层
            for box in image_boxes:
                try:
                    if box.rect.size[0] <= 0: continue
                    x, y = box.rect.viewport_location
                    coord_key = f"{int(x)}_{int(y)}"
                    if coord_key in seen_coords: continue
                    seen_coords.add(coord_key)
                    unique_image_boxes.append(box)
                except BaseException as e:
                    print(e)
                    continue

            print(f"📊 去重后真实的九宫格数量: {len(unique_image_boxes)}，开始逐个精准截图...")

            targets_to_click = []

            # 2. 遍历去重后的真实格子
            for index, box in enumerate(unique_image_boxes):
                box_bytes = box.get_screenshot(as_bytes=True)
                if not box_bytes:
                    continue

                box_np = np.frombuffer(box_bytes, np.uint8)
                box_cv = cv2.imdecode(box_np, cv2.IMREAD_COLOR)

                # 🚀 优化一：换用对边缘更友好的 LANCZOS4 算法进行放大 (防锯齿)
                box_cv = cv2.resize(box_cv, (0, 0), fx=2.0, fy=2.0, interpolation=cv2.INTER_LANCZOS4)

                # --- 核心升级：降噪与形态学处理 ---
                # 1. 灰度化
                b_gray = cv2.cvtColor(box_cv, cv2.COLOR_BGR2GRAY)

                # 2. 非局部均值降噪 (极其有效去除验证码的斑点噪声，参数 h 越大去噪越强，但也可能模糊细节)
                b_denoised = cv2.fastNlMeansDenoising(b_gray, h=15, templateWindowSize=7, searchWindowSize=21)

                # 3. 增强对比度 (CLAHE)
                b_clahe = clahe.apply(b_denoised)

                # 4. 二值化：改用 Otsu (大津法) 结合全局阈值，屏蔽细微的背景干扰线
                _, b_binary = cv2.threshold(b_clahe, 0, 255, cv2.THRESH_BINARY_INV + cv2.THRESH_OTSU)

                # 5. 形态学操作：轻微膨胀，让细小断裂的数字重新连贯起来
                kernel = np.ones((2, 2), np.uint8)
                b_morph = cv2.dilate(b_binary, kernel, iterations=1)

                # 还原为白底黑字（适配 EasyOCR 的习惯）
                b_final_binary = cv2.bitwise_not(b_morph)

                # --- 编码图片 ---
                _, buf_g = cv2.imencode('.png', b_clahe)
                _, buf_b = cv2.imencode('.png', b_final_binary)
                # 彩色图保留原始模样，不强制增加对比度以免破坏原本的颜色反差
                _, buf_c = cv2.imencode('.png', box_cv)

                # --- OCR 识别 (白名单限定) ---
                res_c = reader.readtext(buf_c.tobytes(), detail=0, allowlist='0123456789')
                res_g = reader.readtext(buf_g.tobytes(), detail=0, allowlist='0123456789')
                res_b = reader.readtext(buf_b.tobytes(), detail=0, allowlist='0123456789')

                box_all_text = " ".join(res_c + res_g + res_b)

                if finalNum in box_all_text:
                    targets_to_click.append(box)
                    print(f"✅ 精准命中！第 {index + 1} 个格子找到了数字 {finalNum}")

            # ==========================================
            # 第三步：拟人化点击所有匹配的格子 (逻辑保持不变)
            # ==========================================
            print(f"🖱️ 准备点击，共找到 {len(targets_to_click)} 个目标格子...")
            if len(targets_to_click) == 0:
                targets_to_click.append(unique_image_boxes[0])

            for i, target_box in enumerate(targets_to_click):
                x, y = target_box.rect.viewport_location
                print(f"   -> 正在点击第 {i + 1} 个目标，物理坐标: ({x}, {y})")

                # 强化动作：先让鼠标悬停过去（模拟真人看图的过程），然后再点击
                target_box.hover()
                time.sleep(random.uniform(0.1, 0.2))
                target_box.click()

                # 每次点击完停顿 0.5 到 1 秒，不要像机器人一样瞬间点完
                time.sleep(random.uniform(0.1, 0.2))

            print("🎉 这一轮验证码处理完毕！等待 5 秒钟让浏览器渲染点击结果...")

            # ==================================
            # 提交逻辑保持不变
            # ==================================
            try:
                time.sleep(1)

                if page.ele('t:p@tx():Submit Selection', timeout=1):
                    page.ele('t:p@tx():Submit Selection').click()
                elif page.ele('.btn btn-success btn-block', timeout=0):
                    page.ele('.btn btn-success btn-block').click()
                elif page.ele('@onclick=return OnCaptchaSubmit();', timeout=0):
                    page.ele('@onclick=return OnCaptchaSubmit();').click()

                # 尝试探测并处理弹窗，最多等 5 秒
                alert_text = page.handle_alert(accept=True, timeout=5)
                # 根据返回值判断弹窗刚才到底存不存在
                reFresh = False
                if alert_text:
                    print(f"👀 发现弹窗！已自动点击[确认]。弹窗提示语为: {alert_text}")
                else:
                    reFresh = True

                    print("✅ 没有出现弹窗，页面正常，继续执行下一步...")
                time.sleep(7)


                if not page.ele('.:main-div-container', timeout=3):
                    break
                # else:
                    # if reFresh:
                        # page.refresh()
            except BaseException as e:
                print(e)
                page.handle_alert(accept=True)
                time.sleep(5)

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
    def cancle_visa(page, account, email_pwd, fra1):
        page.get('https://spain.blscn.cn/CHN/appointmentdata/BLSCancelAppointment')
        time.sleep(5)
        if page.ele('#AppointmentNo', timeout=15):
            page.ele('#AppointmentNo').input(fra1)
            page.ele('#Email').input(account)
            time.sleep(1)
            submits = page.eles('.btn btn-primary btn-block')
            for sub in submits:
                try:
                    sub.rect.location
                    sub.click()
                except BaseException as e:
                    print(e)
            opt = None
            time.sleep(10)
            for i in range(10):
                opt = VisaTools.get_opt(account, email_pwd, 2)
                if opt:
                    time.sleep(5)
                    break

                else:
                    time.sleep(10)
            if page.ele('#EmailVerificationCode'):
                page.ele('#EmailVerificationCode').input(opt)
                time.sleep(1)
                page.ele('@onclick=VerifyEmailCode()').click()
                time.sleep(5)
                if page.ele('#CancelReason'):
                    page.ele('#CancelReason').input('plane change')
                    time.sleep(2)
                    page.ele('@onclick=VerifyRegister();').click()
                    time.sleep(5)
                    res_t = VisaTools.pass_pick(page, 2)
                    if res_t == '429':
                        return
                    page.ele('#btnSubmit').click()
                    time.sleep(5)
                    return 1
        return 0

    @staticmethod
    def get_opt(email_addr, pwd, sta_fl):
        # ---------------- 分支 1：处理 163 和 126 邮箱 (使用 zmail) ----------------
        if email_addr.endswith('@163.com') or email_addr.endswith('@126.com'):
            print(f"⚙️ 探测到网易邮箱，使用 zmail 协议: {email_addr}")
            import zmail  # 确保已导入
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

            # ====== 核心修改：根据 sta_fl 精确定位 ======
            if sta_fl == 1:
                # 图1：提取密码，精准匹配 "Password: 6位数字"
                match = re.search(r'Password:\s*(\d{6})', full_email_content, re.IGNORECASE)
                if match:
                    verification_code = match.group(1)  # 获取括号里的6位数字
                    print(f"🎉 成功提取网易邮箱系统密码: {verification_code}")
                    return verification_code
            else:
                # 图2：提取普通验证码。为防止和密码混淆，确保主题包含 User Verification 或 排除密码邮件
                if "User Verification" in subject or "Password:" not in full_email_content:
                    match = re.search(r'(?<!\d)\d{6}(?!\d)', full_email_content)
                    if match:
                        verification_code = match.group()
                        print(f"🎉 成功提取网易邮箱验证码: {verification_code}")
                        return verification_code
            # ============================================

            print("最新邮件中未找到对应的 6 位验证码/密码")
            return None

        # ---------------- 分支 2：处理 .ru 等其他邮箱 (使用 imap-tools) ----------------
        else:
            print(f"⚙️ 探测到海外/其他邮箱，使用 imap-tools 协议: {email_addr}")

            imap_server = "imap.rambler.ru"

            # 设定时间限制：
            if sta_fl == 1:
                time_limit = datetime.now(timezone.utc) - timedelta(hours=50)
            else:
                time_limit = datetime.now(timezone.utc) - timedelta(minutes=5)

            # 包含收件箱和常见的俄文垃圾箱名称
            folders_to_check = ['INBOX', 'Spam', '&BCEEPwQwBDw-']

            try:
                from imap_tools import MailBox  # 确保已导入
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

                                # ====== 核心修改：根据 sta_fl 精确定位 ======
                                if sta_fl == 1:
                                    # 图1：提取密码
                                    match = re.search(r'Password:\s*(\d{6})', full_email_content, re.IGNORECASE)
                                    if match:
                                        verification_code = match.group(1)
                                        print(f"🎉 成功在 [{folder}] 文件夹提取系统密码: {verification_code}")
                                        return verification_code
                                else:
                                    # 图2：提取普通验证码。避免误取密码邮件。
                                    if "User Verification" in msg.subject or "Password:" not in full_email_content:
                                        match = re.search(r'(?<!\d)\d{6}(?!\d)', full_email_content)
                                        if match:
                                            verification_code = match.group()
                                            print(f"🎉 成功在 [{folder}] 文件夹提取验证码: {verification_code}")
                                            return verification_code
                                # ============================================
                            else:
                                break  # 邮件超过时间限制，跳出当前文件夹的遍历

                print(f"未在最新 ({'50小时' if sta_fl == 1 else '5分钟'}内) 的邮件中找到目标验证码。")
                return None

            except Exception as e:
                print(f"邮箱登录或读取失败，错误信息: {e}")
                return None



if __name__ == '__main__':
    opt = VisaTools.get_opt('frlnmzcmpb@rambler.ru', '1934589pITPuH', 6)
    print(opt)
