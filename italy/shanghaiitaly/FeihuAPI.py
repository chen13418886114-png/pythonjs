import time
import requests
from typing import Optional, Dict, Any, List


class FeihuAPIError(Exception):
    """API 接口返回错误时抛出的异常"""
    pass


class FeihuAPI:
    def __init__(self, api_key: str, api_secret: str, base_url: str = "http://api.feihu2026.com"):
        """
        初始化飞狐 API 客户端
        :param api_key: 账号中心 - API 设置里的 api_key (user)
        :param api_secret: 账号中心 - API 设置里的 API密钥 (pass)
        :param base_url: 接口基础地址
        """
        self.api_key = api_key
        self.api_secret = api_secret
        self.base_url = base_url.rstrip("/")
        self.token = None
        self.session = requests.Session()

    def _request(self, endpoint: str, params: Dict[str, Any] = None) -> Any:
        """内部通用请求方法"""
        if params is None:
            params = {}

        # 自动注入 token（除了登录接口）
        if endpoint != "/api/sms/login":
            if not self.token:
                self.login()
            params["token"] = self.token

        url = f"{self.base_url}{endpoint}"
        response = self.session.get(url, params=params)
        response.raise_for_status()

        data = response.json()
        if data.get("code") != 200:
            raise FeihuAPIError(f"请求失败 [{data.get('code')}]: {data.get('msg')}")

        return data.get("data")

    def login(self) -> str:
        """登录获取并缓存 Token"""
        data = self._request("/api/sms/login", {
            "user": self.api_key,
            "pass": self.api_secret
        })
        self.token = data["token"]
        return self.token

    def get_user_info(self) -> Dict[str, Any]:
        """查询账户信息 (余额、最大取号数量等)"""
        return self._request("/api/sms/userInfo")

    def get_project_list(self, pid: int = None, name: str = None) -> List[Dict[str, Any]]:
        """
        查询项目列表
        :param pid: 项目 ID (可选)
        :param name: 项目名称或关键词 (可选)
        """
        params = {}
        if pid: params["pid"] = pid
        if name: params["name"] = name
        if not params:
            raise ValueError("pid 和 name 至少需要传入一个")

        result = self._request("/api/sms/projectList", params)
        return result.get("list", [])

    def get_phone(self, pid: int, **kwargs) -> Dict[str, Any]:
        """
        获取手机号
        :param pid: 项目 ID (必填)
        :param kwargs: 可选参数，如 phone, isp, province, cardType, include, exclude, mode, hk
        """
        params = {"pid": pid}
        params.update(kwargs)
        params["cardType"] = "1"
        return self._request("/api/sms/getPhone", params)

    def get_message(self, order_id: str) -> Dict[str, Any]:
        """获取短信内容 (单次查询)"""
        return self._request("/api/sms/getMessage", {"order_id": order_id})

    def get_message_by_phone(self, pid: int, phone: str) -> Dict[str, Any]:
        """通过手机号获取短信内容 (单次查询)"""
        return self._request("/api/sms/getMessageByPhone", {"pid": pid, "phone": phone})

    def cancel_recv(self, order_id: str):
        """释放号码 (按订单号，推荐)"""
        return self._request("/api/sms/cancelRecv", {"order_id": order_id})

    def cancel_recv_by_phone(self, pid: int, phone: str):
        """释放号码 (按手机号)"""
        return self._request("/api/sms/cancelRecvByPhone", {"pid": pid, "phone": phone})

    def cancel_all_recv(self):
        """释放当前账号下所有未完成的号码"""
        return self._request("/api/sms/cancelAllRecv")

    def add_blacklist(self, order_id: str):
        """按订单将号码加入黑名单"""
        return self._request("/api/sms/addBlackList", {"order_id": order_id})

    def add_blacklist_by_phone(self, pid: int, phone: str):
        """按手机号将号码加入黑名单"""
        return self._request("/api/sms/addBlackListByPhone", {"pid": pid, "phone": phone})

    # ================= 扩展便捷方法 =================

    def wait_for_message(self, order_id: str, timeout: int = 120, interval: int = 10) -> Optional[Dict[str, Any]]:
        """
        轮询等待短信到达
        :param order_id: 订单号
        :param timeout: 最大等待时间（秒）
        :param interval: 轮询间隔（官方要求 >= 10秒）
        :return: 成功返回短信数据字典，超时或失败返回 None
        """
        start_time = time.time()
        interval = max(10, interval)  # 强制间隔不低于10秒

        while time.time() - start_time < timeout:
            res = self.get_message(order_id)
            status = res.get("status")

            if status == 3:  # 已完成，收到短信
                return res
            elif status in (4, 5, 6):  # 失败、已释放或超时
                print(f"订单异常结束，状态码: {status}")
                return None

            # status == 1 继续等待
            time.sleep(interval)

        print("轮询接收短信超时")
        return None


if __name__ == '__main__':
    # ================= 1. 配置您的参数 =================
    API_KEY = "pP0QkMJJnDMBomWD"
    API_SECRET = "Oxh0bu5ci49ahXC1zd3e43k48V7h1PVF"


    # 实例化 API 类
    api = FeihuAPI(api_key=API_KEY, api_secret=API_SECRET)
    PROJECT_ID = 10503  # 替换为您要测试的具体项目ID (1382仅为示例)

    # search_keyword = "威孚商务"  # 可以换成 微信、京东、淘宝 等你需要做的项目
    # print(f"=== 场景一：搜索关键字 [{search_keyword}] ===")
    #
    # projects_by_name = api.get_project_list(name=search_keyword)
    #
    # if projects_by_name:
    #     print(f"✅ 共找到 {len(projects_by_name)} 个匹配的项目:")
    #     for p in projects_by_name:
    #         status_msg = "已审核(可取号)" if p.get('status') == 2 else f"异常(状态码:{p.get('status')})"
    #         print(f"   🔹 项目ID (pid): {p.get('project_id')}")
    #         print(f"      名称: {p.get('name')}")
    #         print(f"      价格: ￥{p.get('price')} / 次")
    #         print(f"      状态: {status_msg}\n")
    # else:
    #     print("❌ 未找到相关项目，请更换关键词重试。\n")

    order_id =None
    try:
        # ================= 2. 查余额 (验证连通性) =================
        print("正在获取账户信息...")
        user_info = api.get_user_info()
        print(f"✅ 账户余额: {user_info.get('money')} 元, 可用配额: {user_info.get('available_num')} 个\n")

        # ================= 3. 申请取号 =================
        print(f"正在获取项目 [{PROJECT_ID}] 的手机号...")
        # phone_data = api.get_phone(pid=PROJECT_ID)
        # api.cancel_all_recv()
        phone_data = api.get_phone(pid=PROJECT_ID, phone='15717165915')
        order_id = phone_data.get("order_id")
        phone = phone_data.get("phone")
        print(f"✅ 取号成功！手机号: {phone} (订单号: {order_id})\n")
        time.sleep(2)

        # ================= 4. 等待短信 =================
        print("开始轮询等待短信...")
        # 提示：真实使用时，取消下面三行代码的注释即可开始等待收码

        sms = api.wait_for_message(order_id=order_id, timeout=120, interval=10)
        if sms:
            print(f"🎉 收到短信内容: {sms.get('message')}")
            print(f"🔑 提取的验证码: {sms.get('code')}")

        print("⚠️ (测试模式：跳过真实等待环节，直接进入释放流程以防扣费)")

    except FeihuAPIError as e:
        print(f"❌ 接口业务报错: {e}")
    except Exception as e:
        print(f"❌ 发生未知系统错误: {e}")

    finally:
        # ================= 5. 释放订单 =================
        # 确保只要拿到了 order_id，不管成功还是报错，最后都把号码释放掉
        if 'order_id' in locals() and order_id:
            print(f"\n正在清理资源，释放订单 [{order_id}]...")
            try:
                api.cancel_recv(order_id)
                print("✅ 订单释放成功！")
            except Exception as e:
                print(f"❌ 释放订单失败: {e}")