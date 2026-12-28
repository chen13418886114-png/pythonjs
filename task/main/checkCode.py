import time
import zmail
import re
import random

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


class VfsBannedError(RuntimeError):
    """VFS 返回 403201，当前出口 IP 被限流，需要更换代理出口。"""


class ProxyUnreachableError(RuntimeError):
    """浏览器代理出口连接被关闭/重置（ERR_CONNECTION_CLOSED 等），需要更换节点。"""


class checkCode:

    _PROXY_ERROR_CODES = (
        'ERR_CONNECTION_RESET',
        'ERR_CONNECTION_CLOSED',
        'ERR_CONNECTION_ABORTED',
        'ERR_PROXY_CONNECTION_FAILED',
        'ERR_TUNNEL_CONNECTION_FAILED',
        'ERR_EMPTY_RESPONSE',
        'ERR_SSL_PROTOCOL_ERROR',
    )

    def is_proxy_error_page(self, page) -> bool:
        """快速判断浏览器是否处于代理出口断连错误页（供 getTokenClassMyCV 调用）。"""
        try:
            current_url = page.url or ''
            if 'chrome-error://' in current_url or page.ele('.error-code', timeout=0.2):
                return True
            if any(page.ele(f'text:{code}', timeout=0.1) for code in self._PROXY_ERROR_CODES):
                return True
            return bool(page.ele('text:无法访问此网站', timeout=0.2))
        except Exception:
            return False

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
            if body_text and '"code": "403201"' in body_text:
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
    def passCfCode(self, page, visa_url, on_banned=None, on_proxy_error=None):
        """on_banned: 检测到 403201 时立即回调，可用于销毁并轮换出口环境。
        on_proxy_error: 检测到代理连接关闭/重置时立即回调，可用于快速换节点。"""
        for i in range(7):
            print(f"🔍 正在进行第 {i + 1} 次 CF 拦截探测...")

            # ==========================================
            # 1. 第一时间进行“页面健康体检”
            # ==========================================
            health_status = self.check_page_health(page)

            if health_status == 'proxy_error':
                if on_proxy_error is not None:
                    on_proxy_error()
                    raise ProxyUnreachableError("代理出口连接被关闭，已触发换节点")
                # 代理挂了，刷新也没用，直接跳出，让外层代码换个代理重试
                print("🛑 页面存在致命错误，终止当前 CF 破解循环，准备更换代理或重试...")
                return False

            if health_status == 'server_error':
                print("🛑 页面存在致命错误，终止当前 CF 破解循环，准备更换代理或重试...")
                return False

            if health_status == 'banned_error' and on_banned is not None:
                on_banned()
                raise VfsBannedError("VFS 403201 出口被限流，已触发换 IP")

            if health_status in ['session_error', 'banned_error']:
                # 会话过期了，还可以抢救一下，重新加载目标网址
                print("🔄 尝试重新加载目标网址恢复会话...")
                page.get(visa_url)
                page.wait.load_start()
                continue  # 直接进入下一次循环探测
            if self.handle_stuck_loader(page):
                print("🔄 刚才因 Loader 卡死执行了刷新，重新开始本轮探测...")
                continue
            # ==========================================
            # 2. 成功条件前置判断
            # ==========================================
            # if i ==7:
            #     if not page.ele('#email', timeout=1):
            #         print("✅ 发现邮箱输入框，无需 CF 验证或已通过！")
            #         return True

            token_ele = page.ele('@name=cf-turnstile-response', timeout=1)
            if token_ele and token_ele.value:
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
            # cf_container = page.ele('tag:app-cloudflare-captcha-container', timeout=2)
            cf_container = page.ele('tag:app-cloudflare-captcha-container', timeout=2)
            if cf_container:
                try:
                    # 优先定位容器内真正可见的 CF iframe（过滤掉 0x0 的隐藏 iframe）
                    target_ele = None
                    for iframe in cf_container.eles('tag:iframe', timeout=1):
                        w, h = iframe.rect.size
                        if w > 100 and h > 40:
                            target_ele = iframe
                            break

                    # 如果没抓到 iframe（比如在 Shadow DOM 里），退回使用外层容器，按标准宽度 300 计算
                    if target_ele:
                        w, h = target_ele.rect.size
                        click_target = target_ele
                    else:
                        w, h = 300, 65
                        click_target = cf_container

                    # 偶数次点左侧（正常 LTR），奇数次点右侧（反向 RTL，如希伯来语/阿拉伯语）
                    if i % 2 == 0:
                        rx = random.randint(26, 36)
                        side = "左侧(LTR)"
                    else:
                        rx = random.randint(int(w - 36), int(w - 26))
                        side = "右侧(RTL)"

                    ry = random.randint(int(h / 2) - 5, int(h / 2) + 5)

                    print(f"🖱️ 发现 CF 验证框，尝试点击{side} 坐标偏移: (x={rx}, y={ry})")
                    click_target.click.at(offset_x=rx, offset_y=ry)
                    time.sleep(2)
                except Exception as e:
                    print(f"点击 CF 框异常: {e}")
            else:
                time.sleep(1)

        return False  # 5 次循环跑完都没拿到 Token，返回失败




if __name__ == '__main__':
    checkCode = checkCode()




