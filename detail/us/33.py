import time
import random
import traceback
from patchright.sync_api import sync_playwright


def solve_turnstile(url: str):
    with sync_playwright() as p:
        context = p.chromium.launch_persistent_context(
            user_data_dir="./chrome_profile",
            channel="chrome",
            headless=False,
            no_viewport=True,
        )

        page = context.pages[0] if context.pages else context.new_page()
        page.goto(url, wait_until="domcontentloaded")

        print("正在检测页面中的 Turnstile 验证框...")

        target_box = None
        # 轮询 20 秒，等待真正的验证框 iframe 渲染并拥有宽高
        for i in range(20):
            # 获取页面上所有潜在的 Cloudflare iframe（包括通过 title 或 src 标识的）
            iframes = page.locator(
                'iframe[src*="cloudflare"], iframe[title*="Cloudflare"], iframe[title*="Widget"]').all()

            # 备用方案：如果上面没选到，抓取页面所有 iframe
            if not iframes:
                iframes = page.locator('iframe').all()

            for frame in iframes:
                try:
                    box = frame.bounding_box()
                    # 真正的验证框通常宽度在 200~400px，高度在 50~100px 之间
                    if box and box["width"] > 100 and box["height"] > 40:
                        target_box = box
                        break
                except Exception:
                    continue

            if target_box:
                print(
                    f"第 {i + 1} 秒检测到有效验证框：尺寸 {target_box['width']}x{target_box['height']}，位置 ({target_box['x']}, {target_box['y']})")
                break
            time.sleep(1)

        if not target_box:
            print("未找到可见的验证框 iframe，可能处于纯后台无感验证阶段，或页面尚未加载完毕。")
        else:
            # 等待 1~2 秒确保复选框内部的画布与交互逻辑挂载完成
            time.sleep(random.uniform(1.2, 2.0))

            # 计算复选框相对于 iframe 容器的点击坐标
            click_x = target_box["x"] + random.uniform(26, 32)
            click_y = target_box["y"] + (target_box["height"] / 2) + random.uniform(-2, 2)

            print(f"执行模拟鼠标移动并点击坐标: ({click_x:.1f}, {click_y:.1f})")
            page.mouse.move(click_x, click_y, steps=random.randint(15, 25))
            time.sleep(random.uniform(0.1, 0.25))
            page.mouse.click(click_x, click_y)
            print("点击指令已发送。")

        # 检查是否成功产出 Token
        print("等待验证结果...")
        response_input = page.locator('input[name="cf-turnstile-response"]')
        for _ in range(20):
            time.sleep(1)
            try:
                token = response_input.get_attribute("value")
                if token:
                    print(f"验证成功！获取到 Token: {token[:20]}...")
                    break
            except Exception:
                pass
        else:
            print("未能读取到 Token，请查看页面是否出现循环刷新。")

        time.sleep(6)
        context.close()


if __name__ == "__main__":
    solve_turnstile("https://www.usvisascheduling.com/zh-CN/SignIn")