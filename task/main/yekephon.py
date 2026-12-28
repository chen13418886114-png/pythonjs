import requests


class yeke:
    def login(self, username, password):
        """
        用户登录接口
        :param username: 用户名
        :param password: 密码
        :return: 返回包含token、余额等信息的字典
        """
        url = "http://api.sqhyw.net:90/api/logins"
        params = {
            "username": username,
            "password": password
        }
        response = requests.get(url, params=params)
        if response.status_code == 200:
            return response.json()
        else:
            return {"message": "请求失败", "status_code": response.status_code}

    def get_balance(self, token):
        """
        用户获取余额接口
        :param token: 登录返回的token
        :return: 返回包含余额信息的字典
        """
        url = "http://api.sqhyw.net:90/api/get_myinfo"
        params = {
            "token": token
        }
        response = requests.get(url, params=params)
        if response.status_code == 200:
            return response.json()
        else:
            return {"message": "请求失败", "status_code": response.status_code}

    def get_mobile(self, token, project_id, special=None, loop=None, operator=None, phone_num=None, scope=None, address=None,
                   api_id=None, scope_black=None, creat_time=None, designatedlD=None):
        """
        用户取卡接口
        :param token: 登录返回的token
        :param project_id: 项目ID
        :param special: 是否从专属取卡，默认None
        :param loop: 是否过滤项目，默认None
        :param operator: 运营商，默认None
        :param phone_num: 指定取号的手机号，默认None
        :param scope: 指定号段，默认None
        :param address: 归属地选择，默认None
        :param api_id: 开发者用户ID，默认None
        :param scope_black: 排除号段，默认None
        :param creat_time: 过滤上线时间，默认None
        :param designatedlD: 指定卡商id，默认None
        :return: 返回包含手机号、剩余取卡数等信息的字典
        """
        url = "http://api.sqhyw.net:90/api/get_mobile"
        params = {
            "token": token,
            "project_id": project_id,
            "special": special,
            "loop": loop,
            "operator": operator,
            "phone_num": phone_num,
            "scope": scope,
            "address": address,
            "api_id": api_id,
            "scope_black": scope_black,
            "creat_time": creat_time,
            "designatedlD": designatedlD
        }
        # 过滤掉值为None的参数
        params = {k: v for k, v in params.items() if v is not None}
        response = requests.get(url, params=params)
        if response.status_code == 200:
            return response.json()
        else:
            return {"message": "请求失败", "status_code": response.status_code}

    def get_message(self, token, project_id, phone_num, special=None):
        """
        用户获取短信接口
        :param token: 登录返回的token
        :param project_id: 项目ID
        :param phone_num: 取卡返回的手机号
        :param special: 如果取卡时调用了此参数，这里必须要填，默认None
        :return: 返回包含验证码、短信内容等信息的字典
        """
        url = "http://api.sqhyw.net:90/api/get_message"
        params = {
            "token": token,
            "project_id": project_id,
            "phone_num": phone_num,
            "special": special
        }
        # 过滤掉值为None的参数
        params = {k: v for k, v in params.items() if v is not None}
        response = requests.get(url, params=params)
        if response.status_code == 200:
            return response.json()
        else:
            return {"message": "请求失败", "status_code": response.status_code}

    def free_mobile(self, token, project_id=None, special=None, phone_num=None):
        """
        用户释放号码接口
        :param token: 登录返回的token
        :param project_id: 项目ID，默认None
        :param special: 如果取卡时调用了此参数，这里必须要填，默认None
        :param phone_num: 取卡接口返回的手机号，默认None
        :return: 返回释放结果的字典
        """
        url = "http://api.sqhyw.net:90/api/free_mobile"
        params = {
            "token": token,
            "project_id": project_id,
            "special": special,
            "phone_num": phone_num
        }
        # 过滤掉值为None的参数
        params = {k: v for k, v in params.items() if v is not None}
        response = requests.get(url, params=params)
        if response.status_code == 200:
            return response.json()
        else:
            return {"message": "请求失败", "status_code": response.status_code}

    def add_blacklist(self, token, project_id, phone_num, special=None):
        """
        用户拉黑号码接口
        :param token: 登录返回的token
        :param project_id: 项目ID
        :param phone_num: 取卡接口返回的手机号
        :param special: 如果取卡时调用了此参数，这里必须要填，默认None
        :return: 返回拉黑结果的字典
        """
        url = "http://api.sqhyw.net:90/api/add_blacklist"
        params = {
            "token": token,
            "project_id": project_id,
            "phone_num": phone_num,
            "special": special
        }
        # 过滤掉值为None的参数
        params = {k: v for k, v in params.items() if v is not None}
        response = requests.get(url, params=params)
        if response.status_code == 200:
            return response.json()
        else:
            return {"message": "请求失败", "status_code": response.status_code}

    def get_joined(self, token):
        """
        获取已对接专属接口
        :param token: 登录返回的token
        :return: 返回包含已对接专属信息的字典
        """
        url = "http://api.sqhyw.net:90/api/get_join"
        params = {
            "token": token
        }
        response = requests.get(url, params=params)
        if response.status_code == 200:
            return response.json()
        else:
            return {"message": "请求失败", "status_code": response.status_code}

    def rejoin(self, token, key_):
        """
        重新对接接口
        :param token: 登录返回的token
        :param key_: 需要重新对接的专属对接码或是专属ID
        :return: 返回重新对接结果的字典
        """
        url = "http://api.sqhyw.net:90/api/sub_join"
        params = {
            "token": token,
            "key_": key_
        }
        response = requests.get(url, params=params)
        if response.status_code == 200:
            return response.json()
        else:
            return {"message": "请求失败", "status_code": response.status_code}

    # 示例调用
    if __name__ == "__main__":
        # 登录
        login_result = login("chen13418886114", "Visa1288@")
        if "token" in login_result:
            token = login_result["token"]
            # 获取余额
            balance_result = get_balance(token)
            print("余额信息:", balance_result)

            # 取卡
            mobile_result = get_mobile(token, "758713")
            print("取卡信息:", mobile_result)
            if "mobile" in mobile_result:
                phone_num = mobile_result["mobile"]
                # 获取短信
                message_result = get_message(token, "758713", phone_num)
                print("短信信息:", message_result)

                # 释放号码
                free_result = free_mobile(token, "758713", phone_num=phone_num)
                print("释放号码结果:", free_result)

                # 拉黑号码
                # blacklist_result = add_blacklist(token, "758713", phone_num)
                # print("拉黑号码结果:", blacklist_result)

            # 获取已对接专属
            # joined_result = get_joined(token)
            # print("已对接专属信息:", joined_result)
            #
            # # 假设获取到的专属对接码为'example_key_'，重新对接
            # rejoin_result = rejoin(token, 'example_key_')
            # print("重新对接结果:", rejoin_result)
        else:
            print("登录失败:", login_result)
