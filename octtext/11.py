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
print("[ 系统 ] 模型加载完毕！")


def get_latest_captcha_via_zmail(email_address, password_or_code):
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


def extract_otp_from_image(image_path):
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


# === 完整的业务流水线 ===
if __name__ == "__main__":

    # 1. 填入你的163邮箱配置
    MY_EMAIL = "chen13418886190@163.com"
    MY_POP3_PASSWORD = "ZQFESTHIWECEMCQU"  # 注意：去163邮箱网页端->设置->POP3/SMTP/IMAP中生成的16位授权码

    # 2. 自动连接邮箱并下载图片
    success = get_latest_captcha_via_zmail(MY_EMAIL, MY_POP3_PASSWORD)

    # 3. 如果扒图成功，启动全新的多重过滤识别
    if success:
        print("[ 系统 ] 启动融合版多重魔法 OCR 识别...")
        otp_result = extract_otp_from_image("test.png")
        print(f"\n>>>> 自动化解析出的最终验证码是: {otp_result} <<<<\n")