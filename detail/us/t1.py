import ddddocr
import os

# 初始化 ddddocr (最纯净的版本，没有任何额外参数，如果要测试新版模型可以加上 beta=True)
ocr = ddddocr.DdddOcr(show_ad=False)


def test_raw_images():
    print("🚀 开始进行纯裸图 ddddocr 识别测试...\n")

    # 循环读取 1 到 6 的图片
    for i in range(1, 7):
        # 自动兼容 .jpg 和 .png 后缀
        img_path = f"{i}.jpg"
        if not os.path.exists(img_path):
            img_path = f"{i}.png"

        # 如果还是找不到图片，跳过
        if not os.path.exists(img_path):
            print(f"❌ 找不到图片: {i}.jpg 或 {i}.png")
            continue

        try:
            # 1. 纯原生读取图片二进制数据 (完全不经过 OpenCV)
            with open(img_path, 'rb') as f:
                img_bytes = f.read()

            # 2. 直接喂给 ddddocr 识别
            result = ocr.classification(img_bytes)

            # 3. 打印原生态的结果，为了对比更清晰，转为大写
            result_upper = result.upper()
            print(f"🖼️ [图片 {img_path}] 原始识别结果: 【{result_upper}】")

        except Exception as e:
            print(f"⚠️ 处理 [图片 {img_path}] 时出错: {e}")


if __name__ == "__main__":
    test_raw_images()
    print("\n✅ 测试完毕！")