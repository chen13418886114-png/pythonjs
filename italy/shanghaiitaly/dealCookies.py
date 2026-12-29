import random
import ast

class dealCookies:
    def __init__(self):
        self.target_value = 0
    def delCf(self, cok):
        cokstr = ''
        for cookie in cok:
            if cookie['name'] not in ['duokai', 'domain']:
                try:
                    cokstr = cokstr + cookie['name'] + '=' + cookie['value'] + '; '
                except BaseException as e:
                    print(e)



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

