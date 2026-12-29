import time
import random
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

        print("正在等待验证码 iframe 出现...")

        # 1. 直接定位 Cloudflare 的验证 iframe
        cf_iframe = page.locator('iframe[src*="challenges.cloudflare.com"]')

        try:
            # 等待 iframe 渲染并可见
            cf_iframe.wait_for(state="visible", timeout=20000)
            # 留出 1~2 秒让复选框在 iframe 内部完成绘制
            time.sleep(random.uniform(1.5, 2.5))
        except Exception:
            print("未在超时时间内检测到验证框，请检查页面是否发生变化。")
            return

        # 2. 获取 iframe 的真实屏幕坐标
        box = cf_iframe.bounding_box()
        if box:
            # 复选框通常在 iframe 左侧约 26~30px、垂直居中的位置
            target_x = box["x"] + random.uniform(26, 30)
            target_y = box["y"] + (box["height"] / 2) + random.uniform(-2, 2)

            print(f"成功找到验证框！移动鼠标并点击坐标: ({target_x:.1f}, {target_y:.1f})")

            # 模拟真人鼠标平滑滑动并点击
            page.mouse.move(target_x, target_y, steps=random.randint(15, 25))
            time.sleep(random.uniform(0.15, 0.35))
            page.mouse.click(target_x, target_y)
            print("已点击，等待验证结果...")
        else:
            print("获取 iframe 坐标失败。")
            return

        # 3. 等待验证通过（token 生成即代表通过）
        turnstile_input = page.locator('input[name="cf-turnstile-response"]')
        for _ in range(25):
            time.sleep(1)
            token = turnstile_input.get_attribute("value")
            if token:
                print(f"验证成功！拿到 Token: {token[:25]}...")
                break
        else:
            print("等待超时，请观察浏览器是否进入循环或刷新。")

        # 保留几秒查看后续跳转结果
        time.sleep(6)
        context.close()


if __name__ == "__main__":
    solve_turnstile("https://www.usvisascheduling.com/zh-CN/SignIn")