import os
import threading
from playwright.sync_api import sync_playwright
from ClashProxyManager import ClashProxyManager

# ==========================================
# 1. 环境清理与节点切换
# ==========================================
if 'http_proxy' in os.environ: del os.environ['http_proxy']
if 'https_proxy' in os.environ: del os.environ['https_proxy']
if 'no_proxy' in os.environ: del os.environ['no_proxy']

manager = ClashProxyManager()
try:
    manager.switch_to_next_node()
except Exception as e:
    print(f"⚠️ 获取代理失败，等待 10 秒后重试... 错误: {e}")

# ==========================================
# 2. 封装 Playwright 任务
# ==========================================
def run_playwright_task():
    with sync_playwright() as p:
        print("🚀 正在启动浏览器，强制接管底层代理参数...")

        browser = p.chromium.launch(
            headless=False,
            args=[
                '--disable-blink-features=AutomationControlled',
                '--proxy-server=http://127.0.0.1:7897',  # 走你的 Clash 7897 端口
            ]
        )

        context = browser.new_context(viewport={'width': 1920, 'height': 1080})
        page = context.new_page()

        print("🌐 正在访问 [海外] 查 IP 网站...")
        try:
            # 🌟 关键修改：换成了海外的 IP 探测接口
            page.goto("https://api.myip.com", timeout=15000)
            
            print("\n====== 当前浏览器真实海外 IP ======")
            print(page.locator("body").inner_text())
            print("===================================\n")
        except Exception as e:
            print(f"❌ 访问页面失败: {e}")
            
        browser.close()

# ==========================================
# 3. 启动独立线程
# ==========================================
if __name__ == "__main__":
    print("🧵 正在创建独立线程运行 Playwright...")
    t = threading.Thread(target=run_playwright_task)
    t.start()
    t.join()  
    print("✅ 所有任务执行结束！")