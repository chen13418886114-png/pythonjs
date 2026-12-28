from datetime import time

from DrissionPage import WebPage, ChromiumOptions, ChromiumPage
import re
import time
from platform_config import configure_chromium_options, get_browser_path


def _browser_options():
    return configure_chromium_options(ChromiumOptions().set_browser_path(get_browser_path()))

class getWite:
    def sendWite(self):
        co = _browser_options()
        page = ChromiumPage(addr_or_opts=co)
        try:
            page.get('https://schttp.shanchendaili.com/')
            page.ele('@href=javascript:gotoLogin(0);').click(by_js=True)
            time.sleep(1)
            page.ele('#m_l_tc_username').clear()
            page.ele('#m_l_tc_password').clear()
            time.sleep(1)
            page.ele('#m_l_tc_username').input('13418886114')
            page.ele('#m_l_tc_password').input('Visa1288@')
            time.sleep(1)
            page.ele('.wic_submit_btn_ok login-submit').click(by_js=True)
            time.sleep(1)
            page.ele('@href=/getip/').click(by_js=True)
            page.ele('text:1分钟').parent('.inp').click(by_js=True)
            page.ele('@value=生成API链接').click(by_js=True)
            page.ele('text:我同意').click(by_js=True)
            page.ele('text:打开链接').click(by_js=True)
            new_tab = page.latest_tab

            page_content = new_tab.ele('tag:body').text

            # --- 完整代码片段 ---
            new_tab = page.latest_tab
            page_content = new_tab.ele('tag:body').text  # <--- 修改这里
            print("网页返回的内容是:", page_content)
            if '未在白名单中' in page_content:
                # 4. 提取你截图里高亮的那个 IP 地址（使用正则表达式最方便）
                # 这个正则的意思是：找 "ip" 后面跟着的数字和点
                ip_match = re.search(r'ip([\d\.]+)', page_content)

                if ip_match:
                    extracted_ip = ip_match.group(1)
                    print("成功提取到IP:", extracted_ip)
                else:
                    print("没有找到IP")

                # 5. (可选) 数据拿到了，关闭这个新标签页，程序控制权会自动回到原来的主页面
                new_tab.close()
                time.sleep(1)
                page.ele('去添加白名单').click(by_js=True)
                new_tab = page.latest_tab

                # 1. 找到 id 为 tyt 的表格里的最后一行 (tr:last-child)，然后找里面的带有 red 类的 a 标签
                last_delete_btn = new_tab.ele('css:#tyt tr:last-child a.red', timeout=10)

                # 2. 强制使用 js 点击
                last_delete_btn.click(by_js=True)
                time.sleep(1)
                new_tab.ele('#zd_white', timeout=10).input(extracted_ip)
                time.sleep(1)
                new_tab.ele('@onclick=add_white_zd()', timeout=10).click(by_js=True)
                print(1)


        finally:
            page.quit()


if __name__ == '__main__':
    co = _browser_options()
    page = ChromiumPage(addr_or_opts=co)
    try:
        page.get('https://schttp.shanchendaili.com/')
        page.ele('@href=javascript:gotoLogin(0);').click()
        time.sleep(1)
        page.ele('#m_l_tc_username').input('13418886114')
        page.ele('#m_l_tc_password').input('Visa1288@')
        time.sleep(1)
        page.ele('.wic_submit_btn_ok login-submit').click()
        time.sleep(1)
        page.ele('@href=/getip/').click()
        page.ele('text:1分钟').parent('.inp').click()
        page.ele('@value=生成API链接').click()
        page.ele('text:我同意').click()
        page.ele('text:打开链接').click()
        new_tab = page.latest_tab

        page_content = new_tab.ele('tag:body').text

        # --- 完整代码片段 ---
        new_tab = page.latest_tab
        page_content = new_tab.ele('tag:body').text  # <--- 修改这里
        print("网页返回的内容是:", page_content)
        if '未在白名单中' in page_content:
            # 4. 提取你截图里高亮的那个 IP 地址（使用正则表达式最方便）
            # 这个正则的意思是：找 "ip" 后面跟着的数字和点
            ip_match = re.search(r'ip([\d\.]+)', page_content)

            if ip_match:
                extracted_ip = ip_match.group(1)
                print("成功提取到IP:", extracted_ip)
            else:
                print("没有找到IP")

            # 5. (可选) 数据拿到了，关闭这个新标签页，程序控制权会自动回到原来的主页面
            new_tab.close()
            time.sleep(1)
            page.ele('去添加白名单').click()
            new_tab = page.latest_tab

            # 1. 找到 id 为 tyt 的表格里的最后一行 (tr:last-child)，然后找里面的带有 red 类的 a 标签
            last_delete_btn = new_tab.ele('css:#tyt tr:last-child a.red', timeout=10)

            # 2. 强制使用 js 点击
            last_delete_btn.click(by_js=True)
            time.sleep(1)
            new_tab.ele('#zd_white', timeout=10).input(extracted_ip)
            time.sleep(1)
            new_tab.ele('@onclick=add_white_zd()', timeout=10).click()
            print(1)





    finally:
        page.quit()


