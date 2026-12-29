import random
import ast

class dealCookies:
    def __init__(self):
        self.target_value = 0
    def delCookie(self, cookies):
        try:
            target_names = ['JSESSIONID', '1c91aa2ed88bb5b8f26ec052a20ea1d7', 'XSRF-TOKEN']
            result = {cookie['name']: cookie['value'] for cookie in cookies if cookie['name'] in target_names}
            jsID = None
            xsToken = None
            token = None
            # 打印提取结果
            for name, value in result.items():
                if name == 'JSESSIONID':
                    jsID = value
                if name == 'XSRF-TOKEN':
                    xsToken = value
                if name == '1c91aa2ed88bb5b8f26ec052a20ea1d7':
                    token = value
                print(f"{name}: {value}")
            return token, jsID, xsToken
        except BaseException as e:
            print(e)










