import random
import ast

class dealCookies:
    def __init__(self):
        self.target_value = 0
    # def delCf(self, cok):
    #     cokstr = ''
    #     for cookie in cok:
    #         if cookie['name'] not in ['duokai', 'domain']:
    #             try:
    #                 cokstr = cokstr + cookie['name'] + '=' + cookie['value'] + '; '
    #             except BaseException as e:
    #                 print(e)
    #
    #
    #
    #     return cokstr
    def delCf(self, cok):
        """
        处理 Cookie 列表，拼接成 Header 字符串，剔除无用字段。
        兼容普通字典(DrissionPage)和对象(RuyiPage)格式。
        """
        cookie_parts = []

        for cookie in cok:
            try:
                # 【核心兼容逻辑】: 自动判断传进来的是字典还是对象
                if isinstance(cookie, dict):
                    name = cookie.get('name', '')
                    value = cookie.get('value', '')
                else:
                    name = getattr(cookie, 'name', '')
                    value = getattr(cookie, 'value', '')

                # 过滤掉不需要的 cookie 且确保 name 不为空
                if name and name not in ['duokai', 'domain']:
                    cookie_parts.append(f"{name}={value}")

            except Exception as e:
                print(f"处理单个 Cookie 时异常: {e}")

        # 【性能优化】: 使用 join 拼接，比用 + 号循环拼接更快，且格式更标准 (A=1; B=2)
        cokstr = "; ".join(cookie_parts)

        return cokstr
    def delCfS(self, cok):
        cokList = str(cok).split(';')
        cokStr = ''
        for cookie in cokList:
            try:
                if 'lt_sn' in cookie.split('=')[0]:
                    cokStr = cokStr +  cookie + '; '
            except BaseException as e:
                print(e)

        return cokStr
    def delCfF(self, cok):
        cokList = str(cok).split(';')
        cokStr = ''
        for cookie in cokList:
            try:
                if 'cf_clearance' in cookie.split('=')[0]:
                    cokStr = cokStr +  cookie + '; '
            except BaseException as e:
                print(e)

        return cokStr





