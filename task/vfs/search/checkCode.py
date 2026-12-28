import time
import zmail
import re
import random
import json

from loguru import logger
import os
from yekephon import yeke
yeke = yeke()
# 获取当前项目的目录
project_dir = os.path.dirname(os.path.abspath(__file__))

# 定义日志文件的路径
log_file_path = os.path.join(project_dir, "app.log")

# 添加一个文件处理器来记录日志
logger.add(log_file_path)
class checkCode:

    def has_turnstile_error(self, page):
        markers = ('验证失败', '故障排除', 'Verification failed',
                   'Troubleshooting', 'challenge-error-text')
        try:
            if any(marker in (page.html or '') for marker in markers):
                return True
            if page.ele('text:验证失败', timeout=0.3) or page.ele('text:故障排除', timeout=0.3):
                return True
            for iframe_ele in page.eles('tag:iframe'):
                try:
                    frame = page.get_frame(iframe_ele, timeout=0.5)
                    if frame and any(marker in (frame.html or '') for marker in markers):
                        return True
                except BaseException:
                    continue
        except BaseException:
            return False
        return False

    def log_turnstile_diagnostics(self, page, event, **extra):
        try:
            html = page.html or ''
            token_ele = page.ele('@name=cf-turnstile-response', timeout=0.3)
            token_value = token_ele.value if token_ele else None
            data = {
                'event': event, 'url': page.url,
                'has_email': bool(page.ele('#email', timeout=0.3)),
                'has_username': bool(page.ele('@formcontrolname=username', timeout=0.3)),
                'has_widget': bool(page.ele('tag:app-cloudflare-captcha-container', timeout=0.3)),
                'token_length': len(token_value) if token_value else 0,
                'widget_error': self.has_turnstile_error(page),
            }
            data.update(extra)
            logger.info('TURNSTILE_DIAG {}', json.dumps(data, ensure_ascii=False, default=str))
        except BaseException:
            logger.exception('TURNSTILE_DIAG snapshot_failed event={}', event)


    def check_page_health(self, page):
        """
        检查页面健康度
        返回状态:
          - 'healthy': 正常
          - 'proxy_error': 代理失效/断网
          - 'session_error': VFS 会话失效 (page-not-found)
          - 'server_error': VFS 服务器崩溃 (502/503/404)
        """
        current_url = page.url

        # 1. 代理失效 / 网络连接彻底断开
        # Chrome 在代理失效或断网时，URL 通常会变成 chrome-error:// 或者页面包含 ERR_PROXY...
        if 'chrome-error://' in current_url or \
                page.ele('.error-code', timeout=0.5) or \
                page.ele('text:ERR_CONNECTION_RESET', timeout=0.5) or \
                page.ele('text:无法访问此网站', timeout=0.5):
            print("🚨 [ 致命错误 ] 代理 IP 已失效、网络断开或连接被重置 (ERR_CONNECTION_RESET)！")
            return 'proxy_error'

        # 2. VFS 会话失效 / 页面找不到
        if 'page-not-found' in current_url or page.ele('text:Session Expired', timeout=0.5):
            print("⚠️ [ 报警 ] 会话已过期或进入 page-not-found 死胡同！")
            return 'session_error'

        # 3. 网站服务器崩溃 (502, 503, 404 等常见 HTTP 错误页)
        if page.ele('text:502 Bad Gateway', timeout=0.5) or \
                page.ele('text:Service Unavailable', timeout=0.5) or \
                page.ele('text:404 Not Found', timeout=0.5):
            print("⚠️ [ 报警 ] VFS 服务器崩溃或页面 404！")
            return 'server_error'

        # 4. 【新增】检查是否遭遇 403201 封禁 (请求直接返回 JSON)
        body_ele = page.ele('tag:body', timeout=0.5)
        if body_ele:
            body_text = body_ele.text
            if body_text and '403201' in body_text:
                print("🚨 [ 致命拦截 ] 检测到 403201 错误，IP 被封禁或请求过于频繁！")
                logger.error("页面健康检查失败：检测到 VFS 403201 封禁！")
                return 'banned_error'


        return 'healthy'

    def handle_stuck_loader(self, page):
        """
        检测页面是否卡在 VFS 的白屏 loader 状态。
        如果卡死超过指定时间，则强制刷新页面。
        返回: True (发生了刷新), False (没出现或正常加载完毕)
        """
        # 1. 快速探测页面上存不存在这个 class 的 img 标签 (超时给 1~2 秒即可)
        loader = page.ele('.loader-box-inner', timeout=1.5)

        if loader:
            print("⏳ 发现 VFS 加载动画 (loader)... 等待其自然消失...")

            # 2. 核心逻辑：等待这个元素从 DOM 树中被删除或隐藏
            # timeout=8 表示最多等 8 秒。如果 8 秒内消失了，返回 True；如果 8 秒后还在，返回 False
            is_gone = page.wait.ele_deleted('.loader-box-inner', timeout=8)

            if not is_gone:
                print("⚠️ [ 报警 ] 页面疑似白屏卡死，Loader 停留超过 8 秒！执行强制刷新...")
                page.refresh()

                # 等待刷新动作生效
                page.wait.load_start()

                # 刷新后保守停顿一下，让页面重新渲染
                time.sleep(2)
                return True
            else:
                print("✅ 页面正常加载完成，loader 已消失。")

        return False
    def passCfCode(self, page, visa_url, stop_event=None):
        widget_error_count = 0
        widget_clicked = False
        for i in range(8):
            if stop_event is not None and stop_event.is_set():
                self.log_turnstile_diagnostics(page, 'race_cancelled', attempt=i + 1)
                return False
            self.log_turnstile_diagnostics(
                page, 'probe', attempt=i + 1, widget_error_count=widget_error_count
            )
            print(f"🔍 正在进行第 {i + 1} 次 CF 拦截探测...")

            # ==========================================
            # 1. 第一时间进行“页面健康体检”
            # ==========================================
            health_status = self.check_page_health(page)

            if health_status == 'proxy_error' or health_status == 'server_error':
                # 代理挂了或者服务器炸了，刷新也没用，直接跳出，让外层代码换个代理重试
                print("🛑 页面存在致命错误，终止当前 CF 破解循环，准备更换代理或重试...")
                return False

            elif health_status == 'session_error':
                # 会话过期了，还可以抢救一下，重新加载目标网址
                print("🔄 尝试重新加载目标网址恢复会话...")
                page.get(visa_url)
                page.wait.load_start()
                continue  # 直接进入下一次循环探测
            elif health_status == 'banned_error':
                # 403201 最多快速刷新一次；仍被封禁就交给外层更换代理。
                print("🔄 检测到 403201，快速刷新一次复检...")
                page.refresh()
                time.sleep(3)
                if self.check_page_health(page) == 'banned_error':
                    print("🛑 刷新后仍为 403201，立即结束当前代理...")
                    return False
                continue
            if self.handle_stuck_loader(page):
                print("🔄 刚才因 Loader 卡死执行了刷新，重新开始本轮探测...")
                continue
            # ==========================================
            # 2. 成功条件前置判断
            # ==========================================
            if False and i == 2:
                if page.ele('#email', timeout=1) or page.ele('@formcontrolname=username', timeout=1):
                    print("✅ 发现邮箱输入框，无需 CF 验证或已通过！")
                    return True

            page_html = page.html or ''
            widget_error_markers = [
                '故障排除',
                '验证失败',
                'Verification failed',
                'Troubleshooting',
                'challenge-error-text',
            ]
            if self.has_turnstile_error(page):
                self.log_turnstile_diagnostics(page, 'widget_error_fast_fail', attempt=i + 1)
                return False
                widget_error_count += 1
                self.log_turnstile_diagnostics(
                    page, 'widget_error', attempt=i + 1,
                    widget_error_count=widget_error_count
                )
                print(f"⚠️ Turnstile 小组件异常，第 {widget_error_count} 次重新加载目标页")
                if widget_error_count >= 4:
                    self.log_turnstile_diagnostics(page, 'widget_error_abort', attempt=i + 1)
                    return False
                page.get(visa_url)
                page.wait.load_start()
                time.sleep(min(5 + widget_error_count * 3, 15))
                widget_clicked = False
                continue

            token_ele = page.ele('@name=cf-turnstile-response', timeout=1)
            if token_ele and token_ele.value:
                self.log_turnstile_diagnostics(page, 'challenge_passed', attempt=i + 1)
                print(f"✅ 通过校验，拿到 Token: {token_ele.value[:15]}...")
                return True

            # ==========================================
            # 3. 消除干扰：处理同意 Cookie 弹窗
            # ==========================================
            cookie_banner = page.ele('#onetrust-consent-sdk', timeout=1)
            if cookie_banner:
                try:
                    accept_btn = cookie_banner.ele('#onetrust-accept-btn-handler', timeout=1)
                    if accept_btn:
                        accept_btn.click()
                        print('🍪 已点击 Accept All Cookies')
                except Exception as e:
                    print(f"点击 Cookie 弹窗异常: {e}")

            # ==========================================
            # 4. 执行破解：【加入了随机偏移的】拟人化点击
            # ==========================================
            cf_container = page.ele('tag:app-cloudflare-captcha-container', timeout=2)
            if cf_container:
                try:
                    if widget_clicked:
                        self.log_turnstile_diagnostics(page, 'challenge_spinning', attempt=i + 1)
                        time.sleep(5)
                        continue
                    # 🎲 核心优化：生成随机偏移量 (假设原本你写的是 x=50, y=35)
                    # 我们在一个小范围内随机波动，比如 X 在 40~60 之间，Y 在 25~45 之间
                    rx = random.randint(45, 55)
                    ry = random.randint(30, 40)

                    print(f"🖱️ 发现 CF 验证框，执行拟人化随机点击 坐标偏移: (x={rx}, y={ry})")

                    # 使用随机生成的坐标进行点击
                    cf_container.click.at(offset_x=rx, offset_y=ry)
                    widget_clicked = True
                    self.log_turnstile_diagnostics(page, 'widget_clicked', attempt=i + 1)
                    time.sleep(5)
                except Exception as e:
                    print(f"点击 CF 框异常: {e}")
            else:
                time.sleep(random.uniform(10, 15))

        return False  # 5 次循环跑完都没拿到 Token，返回失败




if __name__ == '__main__':
    checkCode = checkCode()




