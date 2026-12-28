import cv2
import numpy as np
import os
import logging
import warnings

# 屏蔽无用的 PyTorch 和环境警告
warnings.filterwarnings("ignore")

# =====================================================================
# 初始化 EasyOCR 深度学习引擎
# ['en'] 代表加载英文和数字识别模型
# gpu=False 代表强行使用 CPU 运行（完美兼容你的 Windows 环境）
# =====================================================================
import easyocr
print("[ 系统 ] 正在加载 EasyOCR 神经网络模型...")
# 首次运行会自动下载一个大约 90MB 的轻量级模型文件，请耐心等待
reader = easyocr.Reader(['en'], gpu=False, verbose=False)
print("[ 系统 ] 模型加载完毕！开始识别图片...")


def extract_otp_from_image(image_path):
    # 1. 读取图片
    img = cv2.imread(image_path)
    if img is None:
        return f"错误: 无法读取图片 {image_path}"

    # 2. 定位绿色的 "OTP" 箭头
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    lower_green = np.array([40, 50, 50])
    upper_green = np.array([85, 255, 255])
    mask = cv2.inRange(hsv, lower_green, upper_green)

    contours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    if not contours:
        return "未定位到绿色的 OTP 箭头"

    largest_contour = max(contours, key=cv2.contourArea)
    x, y, w, h = cv2.boundingRect(largest_contour)

    # 3. 裁剪出数字区域 (ROI)
    crop_x = max(0, x + int(w * 0.8))
    crop_y = max(0, y - int(h * 0.5))
    crop_w = min(img.shape[1] - crop_x, int(w * 3.5))
    crop_h = min(img.shape[0] - crop_y, int(h * 2.0))

    roi = img[crop_y:crop_y + crop_h, crop_x:crop_x + crop_w]
    if roi.size == 0:
        return "裁剪区域无效"

    cv2.imwrite("debug_1_roi_easyocr.png", roi)

    # ==========================================
    # 4. 降维打击：直接把彩色原图扔给神经网络
    # ==========================================
    # allowlist='0123456789' 强制限制模型只输出数字，大幅提升准确率！
    result = reader.readtext(roi, allowlist='0123456789')

    if not result:
        return "未能识别出数字"

    # ==========================================
    # 5. 解析结果
    # EasyOCR 返回格式: [([[x,y], [x,y]...], '文本', 置信度)]
    # ==========================================
    full_text = ""
    for detection in result:
        text_str = detection[1]  # 获取识别出的文本
        full_text += text_str

    # 再次清洗，确保只保留数字
    otp_code = ''.join(filter(str.isdigit, full_text))

    return otp_code if len(otp_code) > 0 else "未能识别出数字"


# === 测试执行部分 ===
if __name__ == "__main__":
    test_image = "otp4.png"

    if os.path.exists(test_image):
        final_code = extract_otp_from_image(test_image)
        print(f"\n>>>> 最终提取码: {final_code} <<<<\n")
    else:
        print("请将需要测试的图片命名为 test.png 并放入代码同级目录。")