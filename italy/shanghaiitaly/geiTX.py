# 导入requests库（若未安装，先执行：pip install requests）
import requests
import time
class My531ApiClient:
    """
    api.my531.com 接口客户端类，封装登录功能及GetPhone、GetMsg、Cancel核心业务接口
    自动管理登录获取的token，后续接口可直接复用有效token
    """
    def __init__(self, base_url="http://api.my531.com"):
        """
        初始化客户端
        :param base_url: 接口基础地址，默认值为 https://api.my531.com
        """
        self.base_url = base_url
        self.token = None  # 用于存储登录后获取的token，初始值为None

    def login(self, username, password):
        """
        封装登录接口，获取并存储token
        :param username: 登录用户名
        :param password: 登录密码
        :param type_val: 响应类型，默认"json"（避免与Python关键字type冲突）
        :return: 登录是否成功（bool），若成功自动存储token，失败返回False
        """
        # 登录接口URL
        login_url = f"{self.base_url}/Login/"
        # 登录查询参数
        login_params = {
            "username": username,
            "password": password,
        }
        response = None
        try:
            # 发送登录GET请求
            response = requests.get(login_url, params=login_params)
            response.raise_for_status()

            # 解析登录响应（优先按JSON解析，便于提取token）
            login_result = response.text
            if response.status_code == 200:
                self.token = login_result.split("|")[1]
                print(f"【登录成功】已获取token：{self.token}")
                return True
            else:
                self.token = None
                return False

            # 注意：此处需根据实际登录接口的返回格式调整token提取逻辑
            # 假设接口返回格式类似 {"token": "xxx", "code": 200}，若实际格式不同，可修改下面的key


        except requests.exceptions.RequestException as e:
            print(f"【登录异常】请求失败：{e}")
            self.token = None
            return False
        except ValueError as e:
            print(f"【登录异常】响应解析JSON失败：{e}，响应文本：{response.text}")
            self.token = None
            return False

    # http: // api.my531.com / GetPhone /?token = 登录返回的token & id = 项目ID & card = 2
    def get_phone(self, id_num, phone=None):
        """
        封装 /GetPhone/ 接口请求（需先登录获取token）
        :param id_num: 接口ID（对应原参数id）
        :param loop: 循环参数，默认1
        :param isp: 运营商参数，默认0
        :param card: 卡类型参数，默认0
        :param area: 地区参数，默认"山东"
        :param phone: 手机号参数，默认"13666666666"
        :param type_val: 响应类型，默认"json"
        :return: 接口响应文本（失败返回None）
        """
        # 先校验token是否存在
        if not self.token:
            print("【GetPhone】错误：尚未登录获取token，请先调用login方法登录")
            return None

        # 接口完整URL
        url = f"{self.base_url}/GetPhone/"
        # 构造查询参数（自动携带已存储的token）
        query_params = {
            "token": self.token,
            "id": id_num,
            "card": 0,
            'phone': phone,
        }

        try:
            response = requests.get(url, params=query_params)
            response.raise_for_status()

            return response.text.split('|')[1]
        except requests.exceptions.RequestException as e:
            print(f"【GetPhone】请求失败：{e}")
            return None

    def get_msg(self, id_num, phone):
        """
        封装 /GetMsg/ 接口请求（需先登录获取token）
        :param id_num: 接口ID（对应原参数id）
        :param phone: 手机号参数
        :param dev: 设备参数，默认"taxin888"
        :param type_val: 响应类型，默认"json"
        :return: 接口响应文本（失败返回None）
        """
        # 先校验token是否存在
        if not self.token:
            print("【GetMsg】错误：尚未登录获取token，请先调用login方法登录")
            return None

        # 接口完整URL
        url = f"{self.base_url}/GetMsg/"
        # 构造查询参数（自动携带已存储的token）

        query_params = {
            "token": self.token,
            "id": id_num,
            "phone": phone,
        }

        try:
            response = requests.get(url, params=query_params)
            response.raise_for_status()
            return response.text
        except requests.exceptions.RequestException as e:
            print(f"【GetMsg】请求失败：{e}")
            return None

    def cancel(self, id_num, phone):
        """
        封装 /Cancel/ 接口请求（需先登录获取token）
        :param id_num: 接口ID（对应原参数id）
        :param phone: 手机号参数
        :param type_val: 响应类型，默认"json"
        :return: 接口响应文本（失败返回None）
        """
        # 先校验token是否存在
        if not self.token:
            print("【Cancel】错误：尚未登录获取token，请先调用login方法登录")
            return None

        # 接口完整URL
        url = f"{self.base_url}/Cancel/"
        # 构造查询参数（自动携带已存储的token）
        query_params = {
            "token": self.token,
            "id": id_num,
            "phone": phone,
        }

        try:
            response = requests.get(url, params=query_params)
            response.raise_for_status()
            return response.text
        except requests.exceptions.RequestException as e:
            print(f"【Cancel】请求失败：{e}")
            return None


# 完整使用示例（可直接运行测试）
if __name__ == "__main__":
    # 1. 创建客户端实例
    api_client = My531ApiClient()

    # 2. 先登录（替换为你的实际用户名和密码）
    login_success = api_client.login(username="chen13418886114", password="Visa1288@")
    if not login_success:
        print("登录失败，无法执行后续接口请求")
    else:
        # 公共参数（根据实际情况修改）
        id_num = 66226


        # 3. 调用GetPhone接口（自动携带token）
        # phone = get_phone_result = api_client.get_phone(
        #     id_num=id_num,
        #     # phone=phone,
        # )
        #
        # print("【GetPhone响应结果】：", phone)
        phone = 16279927993
        get_msg_result = ''
        # 4. 调用GetMsg接口（自动携带token）
        for i  in range(5):
            if '没有收到短信' in get_msg_result:
                print('没有收到短信')
                time.sleep(10)
                get_msg_result = api_client.get_msg(
                    id_num=id_num,
                    phone=phone
                )
            elif get_msg_result == '':
                print('没有收到短信1')
                time.sleep(10)
                get_msg_result = api_client.get_msg(
                    id_num=id_num,
                    phone=phone
                )
            else:
                break


        if get_msg_result:
            print("【GetMsg响应结果】：", get_msg_result)

        # 5. 调用Cancel接口（自动携带token）
        cancel_result = api_client.cancel(
            id_num=id_num,
            phone=phone
        )
        if cancel_result:
            print("【Cancel响应结果】：", cancel_result)