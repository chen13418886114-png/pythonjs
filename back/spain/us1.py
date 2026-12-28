import os
import cv2
import numpy as np
import warnings
import urllib.request

# 忽略无关紧要的底层警告
warnings.filterwarnings("ignore")

# 引入基础库与最新版 AI 库
from rembg import remove
import mediapipe as mp
from mediapipe.tasks import python
from mediapipe.tasks.python import vision


def generate_perfect_visa_photo(input_photo_path, project_dir):
    """
    真正的终极签证照片生成器 (AI 最新 Tasks 驱动版)
    包含：AI 无痕抠图白底 + AI 最新版人脸定位与黄金比例裁剪 + 动态体积控制
    """
    safe_output_path = os.path.join(project_dir, "perfect_visa_photo.jpg")
    TARGET_WIDTH, TARGET_HEIGHT = 413, 531
    TARGET_RATIO = TARGET_WIDTH / TARGET_HEIGHT

    # ==========================================
    # 1. 安全读取照片 (防中文路径乱码)
    # ==========================================
    if not os.path.exists(input_photo_path):
        print(f"❌ 找不到文件: {input_photo_path}")
        return None

    img_data = np.fromfile(input_photo_path, dtype=np.uint8)
    img = cv2.imdecode(img_data, cv2.IMREAD_COLOR)

    if img is None:
        print("❌ 照片解码失败，请检查文件格式。")
        return None

    print("🤖 [1/3] 正在启动 AI 模型进行背景剥离...")

    # ==========================================
    # 2. 扫雷一 & 三：AI 智能抠图并垫入完美纯白背景
    # ==========================================
    # rembg 会自动剥离复杂背景并返回带 Alpha 通道的 RGBA 图像
    rgba_img = remove(img)

    # 提取 Alpha 通道
    alpha_channel = rgba_img[:, :, 3] / 255.0

    # 创建 255 的纯白背景
    white_bg = np.ones_like(rgba_img[:, :, :3], dtype=np.uint8) * 255

    # 将人像融合到纯白背景上
    rgb_img = np.zeros_like(white_bg)
    for c in range(3):
        rgb_img[:, :, c] = (rgba_img[:, :, c] * alpha_channel +
                            white_bg[:, :, c] * (1 - alpha_channel))

    print("👤 [2/3] 正在启动最新版 AI 人脸定位进行排版计算...")

    # ==========================================
    # 3. 扫雷二：AI 最新 Tasks 人脸检测与黄金比例裁剪 (防止形变)
    # ==========================================
    # 自动准备最新版官方 AI 模型文件 (仅 1MB 左右)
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
        # 最新版 API 要求使用 mp.Image 格式，需提供经 OpenCV 转为 RGB 的矩阵
        rgb_for_mp = cv2.cvtColor(rgb_img, cv2.COLOR_BGR2RGB)
        mp_image = mp.Image(image_format=mp.ImageFormat.SRGB, data=rgb_for_mp)

        # 执行最新版 AI 探测
        detection_result = detector.detect(mp_image)

        if not detection_result.detections:
            print("❌ 未检测到清晰人脸，请更换面部更清晰、无遮挡的照片。")
            return None

        # 直接获取最新版 API 返回的绝对像素坐标
        detection = detection_result.detections[0]
        bbox = detection.bounding_box

        face_x = bbox.origin_x
        face_y = bbox.origin_y
        face_w = bbox.width
        face_h = bbox.height

        ih, iw, _ = rgb_img.shape

        # 计算人脸中心点
        center_x = face_x + face_w // 2
        center_y = face_y + face_h // 2

        # --- 签证核心排版逻辑 ---
        # 强制设定头部占总高度的 65% 左右，反推需要的裁剪框尺寸
        target_crop_h = int(face_h / 0.65)
        target_crop_w = int(target_crop_h * TARGET_RATIO)

        # 计算裁剪框的左上角和右下角
        crop_y1 = center_y - int(target_crop_h * 0.45)
        crop_y2 = crop_y1 + target_crop_h
        crop_x1 = center_x - target_crop_w // 2
        crop_x2 = crop_x1 + target_crop_w

        # --- 处理越界情况 (给边缘补白) ---
        pad_top = max(0, -crop_y1)
        pad_bottom = max(0, crop_y2 - ih)
        pad_left = max(0, -crop_x1)
        pad_right = max(0, crop_x2 - iw)

        if pad_top > 0 or pad_bottom > 0 or pad_left > 0 or pad_right > 0:
            # 如果算出的裁剪框超出了原图，就用纯白色填充边缘
            rgb_img = cv2.copyMakeBorder(rgb_img, pad_top, pad_bottom, pad_left, pad_right,
                                         cv2.BORDER_CONSTANT, value=(255, 255, 255))
            # 补偿填充后的坐标偏移
            crop_y1 += pad_top
            crop_y2 += pad_top
            crop_x1 += pad_left
            crop_x2 += pad_left

        # 执行精准裁剪
        cropped_img = rgb_img[crop_y1:crop_y2, crop_x1:crop_x2]

    # 等比缩放到最终的 413x531 (通过 Lanczos4 算法确保极端高清抗锯齿)
    final_img = cv2.resize(cropped_img, (TARGET_WIDTH, TARGET_HEIGHT), interpolation=cv2.INTER_LANCZOS4)

    print("💾 [3/3] 正在动态控制体积并抹除 EXIF 信息...")

    # ==========================================
    # 4. 扫雷四：动态体积控制 + 抹除 EXIF (保持原有逻辑)
    # ==========================================
    quality = 95
    while quality > 50:  # 设定画质底线为 50，防止出现严重马赛克
        success, encoded_image = cv2.imencode('.jpg', final_img, [int(cv2.IMWRITE_JPEG_QUALITY), quality])
        size_kb = len(encoded_image) / 1024

        if size_kb <= 120:
            break
        quality -= 5

    # ==========================================
    # 5. 用纯英文路径写入硬盘 (保持原有逻辑)
    # ==========================================
    with open(safe_output_path, 'wb') as f:
        f.write(encoded_image.tobytes())

    print(f"✅ 终极照片生成完毕！最终体积: {size_kb:.2f}KB (画质参数: {quality})")
    print(f"📂 安全路径: {safe_output_path}")

    return safe_output_path


# 测试调用
generate_perfect_visa_photo("2.png", "./")