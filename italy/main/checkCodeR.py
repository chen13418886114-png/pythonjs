import time
from ruyipage import FirefoxPage, FirefoxOptions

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
    def passCfCode(self, page, visaUrl):
        """
        处理 Cloudflare 验证码与 Cookie 弹窗
        返回: bool (True 表示验证通过，False 表示失败)
        """
        flageU = True

        for i in range(10):
            try:

                body_ele = page.ele('tag:body', timeout=1)
                if body_ele:
                    body_text = body_ele.text
                    if body_text and '"code": "403201"' in body_text:
                        print("🚨 致命拦截：检测到 403201 错误，IP 被封禁或请求过于频繁！")
                        logger.error(f"第 {i + 1} 次轮询时检测到 VFS 403201 封禁！")
                        flageU = False
                        page.get(visaUrl)
                        time.sleep(1)

                       # 直接跳出循环，执行失败处理逻辑
                # ---------------- 1. 检查是否已经获取到 Token ----------------
                token_ele = page.ele('@name=cf-turnstile-response', timeout=1)
                if token_ele:
                    token = token_ele.value
                    if token and token.strip() != '':
                        print('✅ 通过 CF 校验，成功获取 Token')
                        flageU = False
                        break

                # ---------------- 2. 处理 Cookie 弹窗 (防遮挡) ----------------
                cookie_banner = page.ele('#onetrust-consent-sdk', timeout=1)
                if cookie_banner:
                    accept_btn = cookie_banner.ele('#onetrust-accept-btn-handler', timeout=1)
                    if accept_btn:
                        accept_btn.click()
                        print('🍪 已点击 Accept All Cookies，防止遮挡验证码')
                        time.sleep(1)

                # ---------------- 3. 处理 CF 验证码点击 ----------------
                cf_container = page.ele('tag:app-cloudflare-captcha-container', timeout=1)
                if cf_container:
                    # 给 Firefox 一点渲染盾的时间，太快点击会被判定为机器
                    time.sleep(2)

                    try:
                        # RuyiPage 支持这种偏移点击，用于盲点 iframe 内的复选框
                        cf_container.click.at(offset_x=50, offset_y=35)
                        print(f'🖱️ 第 {i + 1} 次尝试点击 CF 验证码区域...')
                    except AttributeError:
                        # 【容错机制】如果你的 RuyiPage 版本不支持 click.at，回退到普通点击
                        cf_container.click()
                        print(f'🖱️ 第 {i + 1} 次尝试普通点击 CF 验证码区域...')

                    # 等待盾的响应和旋转动画
                    time.sleep(3)

                    # ---------------- 4. 再次检查 Token ----------------
                    token_ele = page.ele('@name=cf-turnstile-response', timeout=1)
                    if token_ele:
                        token = token_ele.value
                        if token and token.strip() != '':
                            print('✅ 点击后通过 CF 校验！')
                            flageU = False
                            break

            except Exception as e:
                # 【优化】将 BaseException 替换为了 Exception
                print(f"⚠️ 第 {i + 1} 次检测循环发生异常: {e}")

            # 每次循环没成功的话，等 1 秒再重试
            time.sleep(1)

        # ---------------- 5. 循环结束后的处理 ----------------
        if flageU:
            print("❌ 10 次尝试均未通过 CF 校验，关闭页面")
            page.quit()
            return False  # 【优化】增加返回值，告诉外部调用失败了

        return True  # 【优化】增加返回值，告诉外部调用成功了
    # def passCfCode(self, page):
    #     flageU = True
    #     for i in range(10):
    #
    #         try:
    #
    #             if page.ele('@name=cf-turnstile-response'):
    #                 try:
    #                     token = page.ele('@name=cf-turnstile-response').value
    #                     # print('token', token)
    #                     if token is not None and token != '':
    #                         flageU = False
    #                         print('通过校验')
    #                         break
    #                 except Exception as e:
    #                     print(e)
    #
    #             if page.ele('#onetrust-consent-sdk', timeout=1):
    #
    #                 try:
    #                     cok = page.ele('#onetrust-consent-sdk')
    #                     cok.ele('#onetrust-accept-btn-handler').click()
    #                     print('Accept All Cookies')
    #                 except BaseException as e:
    #                     print(e)
    #             if page.ele('tag:app-cloudflare-captcha-container', timeout=1):
    #                 time.sleep(3)
    #
    #                 frame = page.ele('tag:app-cloudflare-captcha-container')
    #                 frame.click.at(offset_x=50, offset_y=35)
    #
    #                 time.sleep(1)
    #                 if page.ele('@name=cf-turnstile-response'):
    #                     try:
    #                         token = page.ele('@name=cf-turnstile-response').value
    #                         # print('token', token)
    #                         if token is not None and token != '':
    #                             flageU = False
    #                             print('通过校验')
    #                             break
    #                     except Exception as e:
    #                         print(e)
    #
    #         except BaseException as e:
    #             print(e)
    #     if flageU:
    #         page.quit()




if __name__ == '__main__':
    checkCode = checkCode()
    checkCode.getLogeCode(None, '13622382094')



