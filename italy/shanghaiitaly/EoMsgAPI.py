import requests
from urllib.parse import quote
from thirdParty import thirdParty

thirdParty = thirdParty()


class EoMsgAPI:
    # 1. 在初始化方法中增加 timeout 参数，默认设置为 10 秒
    def __init__(self, base_url="http://api.eomsg.com/zc/data.php", poxrix=None, timeout=10):
        self.base_url = base_url
        self.timeout = timeout  # 保存超时时间

        resp = thirdParty.checkNoticeResp('短信token')
        print(resp['rows'][0]['remark'])
        # self.token = None
        self.token = resp['rows'][0]['remark']
        self.pox = poxrix
        # if user and password:
        #     self.login(user, password)

    def login(self, user, password):
        params = {
            'code': 'login',
            'user': user,
            'password': password
        }
        # 2. 在请求中加上 timeout 参数
        response = requests.get(self.base_url, params=params, timeout=self.timeout)
        response.raise_for_status()  # Raise an HTTPError for bad responses (4xx and 5xx)
        result = response.text.strip()
        if result.startswith("ERROR:"):
            raise ValueError(f"Login failed: {result}")
        self.token = result
        print(f"Login successful, token: {self.token}")

    def _request(self, code, **kwargs):
        if not self.token:
            raise ValueError("No token available. Please log in first.")
        params = {'code': code, 'token': self.token}
        params.update(kwargs)

        # 3. 在请求中加上 timeout 参数
        response = requests.get(self.base_url, params=self._encode_params(params), proxies=self.pox,
                                timeout=self.timeout)
        response.raise_for_status()
        return response.text.strip()

    def _encode_params(self, params):
        encoded_params = {}
        for key, value in params.items():
            if isinstance(value, str):
                encoded_params[key] = quote(value, encoding='utf-8')
            else:
                encoded_params[key] = value
        return encoded_params

    def left_amount(self):
        return self._request('leftAmount')

    def get_phone(self, phone=None, province=None, card_type='实体'):
        return self._request('getPhone', phone=phone, province=province, cardType=card_type)

    def get_msg(self, phone, key_word):
        result = self._request('getMsg', phone=phone, keyWord=key_word)
        # if result.startswith("尚未收到"):
        #     raise ValueError("Message not yet received.")
        return result

    def release(self, phone):
        return self._request('release', phone=phone)

    def block(self, phone):
        return self._request('block', phone=phone)

    def send(self, phone, to_phone, content, proj_id=None):
        params = {'phone': phone, 'toPhone': to_phone, 'content': content}
        if proj_id:
            params['projId'] = proj_id
        return self._request('send', **params)

    def query_used(self):
        return self._request('queryUsed').split('\n')


# 使用示例
if __name__ == "__main__":
    # 你可以在这里指定你想要的超时时间，如果不传则默认是 10 秒
    api = EoMsgAPI(poxrix=None, timeout=15)
    try:
        # 登录并获取token（如果在初始化时已经登录，则这步可以省略）
        # api.login("你的用户名", "你的密码")

        # 查询余额
        # print("Left Amount:", api.left_amount())
        print(1)
        # # 获取号码

        # print("Got Phone:", api.get_phone())

        # print("Got Phone:", api.release(phone="16276933282"))
        # # print(1)
        # print("Got Phone:", api.get_phone(phone="16276933282"))
        # 获取短信（假设已经通过其他方式发送了短信）
        # 注意：这里需要替换为实际的手机号和关键词
        print("Got Msg:", api.get_msg(phone="15570208920", key_word="VFS"))
        # print("Got Msg:", api.get_msg(phone="15180019435", key_word="VFS"))
        # print(1)
        #
        # # 释放号码
        # print("Release Result:", api.release(phone="162xxxxxxxx"))

        # 拉黑号码
        # print("Block Result:", api.block(phone="162xxxxxxxx"))

        # 发送短信（注意：这里的toPhone应该是接收短信的服务号码，不是个人手机号）
        # 而且发送内容需要符合平台规定，否则可能会被封号
        # print("Send Result:", api.send(phone="162xxxxxxxx", to_phone="1069xxxxxxxx", content="测试内容"))

        # 查询历史记录
        # print("Query Used Records:")
        # for record in api.query_used():
        #     print(record)

    # 建议加上 requests.exceptions.Timeout 捕获超时异常
    except requests.exceptions.Timeout:
        print("Error: 请求超时，请检查网络或稍后重试。")
    except Exception as e:
        print("Error:", e)