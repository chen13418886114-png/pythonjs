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




    def delCookie(self, cok, timeNum):
        cok = ast.literal_eval(cok)
        cokstr = ''

        for index, cookie in enumerate(cok):
            if cookie['name'] not in ['duokai', 'domain']:
                if cookie['name'] == '_ga_Z8LKRKHHG4':
                    try:
                        parts = str(cookie['value']).split('.')

                        # 找到要修改的数值的索引位置（在这个例子中是第6个元素，索引为5）
                        # 注意：索引是从0开始的，所以第一个元素的索引是0
                        target_index = 5
                        random_integer = random.randint(120, 200)
                        print(parts[target_index])

                        # 将该位置的字符串转换成整数，加50，然后再转换回字符串

                        if timeNum is None:
                            self.target_value = int(parts[target_index]) + random_integer
                        else:
                            self.target_value = self.target_value + random_integer

                        parts[target_index] = str(self.target_value)

                        # 使用join()方法将列表重新组合成一个字符串
                        modified_string = '.'.join(parts)

                        # 打印修改后的字符串
                        # print(modified_string)
                        cokstr = cokstr + cookie['name'] + '=' + modified_string + '; '

                    except BaseException as e:
                        print(e)




                else:
                    cokstr = cokstr + cookie['name'] + '=' + cookie['value'] + '; '

        return cokstr[:-2]

