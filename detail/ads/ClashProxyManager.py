import os
from datetime import datetime
from openpyxl import load_workbook
import requests


class ClashProxyManager:
    def getConfig(self, center, excel_path='account_config_nl.xlsx'):
        dictAccount, get_account, need_search_mon, dictNeedDateKey, vip_arr, dictNeedTimeKey = {}, {}, [], {}, [], {}

        if not os.path.exists(excel_path):
            print(f"❌ 找不到文件: {excel_path}，请检查路径。")
            return None, None, None, None, None, None

        try:
            wb = load_workbook(excel_path, data_only=True)
            sheet = wb['账号配置']
        except Exception as e:
            print(f"❌ 读取 Excel 失败: {e}")
            return None, None, None, None, None, None

        # =================================================================
        # 1. 精确映射：传入 '北京旅游'，直接找到起始行，往下读 7 个
        # =================================================================
        region_map = {
            '北京旅游': 2, '北京商务': 9, '北京探亲': 16,
            '广州旅游': 23, '广州商务': 30, '广州探亲': 37,
            '成都旅游': 44, '成都商务': 51, '成都探亲': 58,
            '上海旅游': 65, '上海商务': 72, '上海探亲': 79,
            '沈阳旅游': 86, '沈阳商务': 93, '沈阳探亲': 100,
            '武汉旅游': 107, '武汉商务': 114, '武汉探亲': 121,
            '重庆旅游': 128, '重庆商务': 135, '重庆探亲': 142,
            '长沙旅游': 149, '长沙商务': 156, '长沙探亲': 163,
            '福州旅游': 170, '福州商务': 177, '福州探亲': 184,
            '杭州旅游': 191, '杭州商务': 198, '杭州探亲': 205,
            '昆明旅游': 212, '昆明商务': 219, '昆明探亲': 226,
            '南京旅游': 233, '南京商务': 240, '南京探亲': 247,
            '深圳旅游': 254, '深圳商务': 261, '深圳探亲': 268,
            '济南旅游': 275, '济南商务': 282, '济南探亲': 289,
            '西安旅游': 296, '西安商务': 303, '西安探亲': 310,
        }

        # 如果传入的 center (如 '北京旅游') 存在于字典中
        if center in region_map:
            base_row = region_map[center]

            # 循环 1 到 7，自动拼装名称 (如 '北京旅游1') 并获取对应行数据
            for i in range(1, 8):
                row = base_row + i - 1
                account_name = f"{center}{i}"

                dictAccount[account_name] = [
                    sheet[f'B{row}'].value,  # 索引[0]: 邮箱
                    sheet[f'C{row}'].value,  # 索引[1]: 密码
                    sheet[f'D{row}'].value,  # 索引[2]: 中心代码
                    sheet[f'E{row}'].value,  # 索引[3]: 创建时间
                    sheet[f'F{row}'].value,  # 索引[3]: fra
                    row  # 索引[4]: Excel对应的行号
                ]

        # =================================================================
        # 2. VIP 抢号任务配置区
        # =================================================================
        current_time = datetime.now().strftime('%Y-%m-%d %H:%M:%S')

        # 通过判断传入的类型名称里包含哪个城市，来挂载对应的 VIP 任务
        if '北京' in center:
            get_account = {
                '北京法国0': ['yukejia98@163.com', 'Nikanbujianwo47@sh', 'cnBJS2fr', 59, '改约', current_time]}
            need_search_mon = ['June']
            vip_arr = ['北京法国0']
            dictNeedDateKey = {'北京法国0': ['2026-06-15', '2026-06-14', '2026-06-13', '2026-06-12']}

        elif '上海' in center:
            get_account = {'上海法国1': ['chen13418886132@163.com', 'Visa1288@', 'cnSHA2fr', 56, '非改约']}
            need_search_mon = ['September', 'August']
            vip_arr = ['上海法国1']
            dictNeedDateKey = {'上海法国1': ['2026-09-05', '2026-09-04', '2026-09-03', '2026-09-02', '2026-09-01', '2026-08-31', '2026-08-30', '2026-08-29', '2026-08-28', '2026-08-27', '2026-08-26', '2026-08-25', '2026-08-24', '2026-08-23', '2026-08-22', '2026-08-21', '2026-08-20', '2026-08-19', '2026-08-18', '2026-08-17', '2026-08-16', '2026-08-15', '2026-08-14', '2026-08-13', '2026-08-12', '2026-08-11', '2026-08-10', '2026-08-09', '2026-08-08', '2026-08-07', '2026-08-06', '2026-08-05', '2026-08-04', '2026-08-03', '2026-08-02', '2026-08-01']}

        elif '南京' in center:
            get_account = {'南京法国0': ['yukejia98@163.com', 'Qwer1234!', 'cnNKG2fr', 57, '改约', current_time]}
            need_search_mon = ['June']
            vip_arr = ['南京法国0']
            dictNeedDateKey = {'南京法国0': ['2026-06-06', '2026-06-05', '2026-06-04']}

        elif '深圳' in center:
            get_account = {
                # '深圳法国0': ['571790421@qq.com', 'Tl.123456789', 'cnSZX2fr', 46, '非改约'],
                '深圳荷兰1': ['chen13418886795@163.com', 'Visa1288@', 'cnSZX2nl', 62, '改约'],
            }
            need_search_mon = ['September', 'August']
            vip_arr = ['深圳荷兰1']
            dictNeedDateKey = {
                # '深圳法国0': ['2026-08-07', '2026-08-06', '2026-08-05', '2026-08-04', '2026-08-03', '2026-08-02', '2026-08-01', '2026-07-31', '2026-07-30', '2026-07-29', '2026-07-28', '2026-07-27', '2026-07-26', '2026-07-25', '2026-07-24', '2026-07-23', '2026-07-22', '2026-07-21', '2026-07-20', '2026-07-19', '2026-07-18', '2026-07-17', '2026-07-16', '2026-07-15', '2026-07-14'],
                '深圳荷兰1': ['2026-09-03', '2026-09-02', '2026-09-01', '2026-08-31', '2026-08-30', '2026-08-29', '2026-08-28', '2026-08-27'],

            }
        elif '武汉' in center:
            get_account = {
                # '深圳法国0': ['571790421@qq.com', 'Tl.123456789', 'cnSZX2fr', 46, '非改约'],
                '武汉法国1': ['songqiqi03031@163.com', 'Sqq18846150505=', 'cnSZX2fr', 57, '非改约'],
            }
            need_search_mon = ['August']
            vip_arr = ['武汉法国1']
            dictNeedDateKey = {
                # '深圳法国0': ['2026-08-07', '2026-08-06', '2026-08-05', '2026-08-04', '2026-08-03', '2026-08-02', '2026-08-01', '2026-07-31', '2026-07-30', '2026-07-29', '2026-07-28', '2026-07-27', '2026-07-26', '2026-07-25', '2026-07-24', '2026-07-23', '2026-07-22', '2026-07-21', '2026-07-20', '2026-07-19', '2026-07-18', '2026-07-17', '2026-07-16', '2026-07-15', '2026-07-14'],
                '武汉法国1': ["08/31/2026", "08/30/2026", "08/29/2026", "08/28/2026", "08/27/2026", "08/26/2026", "08/25/2026", "08/24/2026", "08/23/2026", "08/22/2026", "08/21/2026", "08/20/2026"]
,

            }

        elif '广州' in center:
            get_account = {
                # '深圳法国0': ['571790421@qq.com', 'Tl.123456789', 'cnSZX2fr', 46, '非改约'],
                '广州法国1': ['songqiqi03031@163.com', 'Sqq18846150505=', 'cnCAN2fr', 54, '非改约'],
            }
            need_search_mon = ['August']
            vip_arr = ['广州法国1']
            dictNeedDateKey = {
                # '深圳法国0': ['2026-08-07', '2026-08-06', '2026-08-05', '2026-08-04', '2026-08-03', '2026-08-02', '2026-08-01', '2026-07-31', '2026-07-30', '2026-07-29', '2026-07-28', '2026-07-27', '2026-07-26', '2026-07-25', '2026-07-24', '2026-07-23', '2026-07-22', '2026-07-21', '2026-07-20', '2026-07-19', '2026-07-18', '2026-07-17', '2026-07-16', '2026-07-15', '2026-07-14'],
                '广州法国1': ['2026-08-21', '2026-08-20', '2026-08-19', '2026-08-18', '2026-08-17', '2026-08-16', '2026-08-15', '2026-08-14', '2026-08-13', '2026-08-12', '2026-08-11', '2026-08-10'],

            }
        elif '成都' in center:
            get_account = {
                '成都法国0': ['13816413238@163.com', 'Nikanbujianwo47@sh', 'cnSZX2fr', 60, '非改约'],

            }
            need_search_mon = ['July']
            vip_arr = ['成都法国0']
            dictNeedDateKey = {
                '成都法国0': ["08/31/2026", "08/30/2026", "08/29/2026", "08/28/2026", "08/27/2026", "08/26/2026", "08/25/2026", "08/24/2026", "08/23/2026", "08/22/2026", "08/21/2026", "08/20/2026"]

            }
        # elif '成都' in center:
        #     get_account = {
        #         '成都法国0': ['13816413238@163.com', 'Nikanbujianwo47@sh', 'cnSZX2fr', 60, '非改约'],
        #
        #     }
        #     need_search_mon = ['July']
        #     vip_arr = ['成都法国0']
        #     dictNeedDateKey = {
        #         '成都法国0': ["08/31/2026", "08/30/2026", "08/29/2026", "08/28/2026", "08/27/2026", "08/26/2026", "08/25/2026", "08/24/2026", "08/23/2026", "08/22/2026", "08/21/2026", "08/20/2026"]
        #
        #     }
        # =================================================================
        # 3. 自动生成全量时间节点 (07:00 ~ 19:00)
        # =================================================================
        time_slots = []
        for h in range(7, 20):
            for m in range(0, 60, 5):
                if h == 19 and m > 0:
                    break
                time_slots.append(f"{str(h).zfill(2)}:{str(m).zfill(2)}")

        for task_name in vip_arr:
            dictNeedTimeKey[task_name] = time_slots

        return dictAccount, get_account, need_search_mon, dictNeedDateKey, vip_arr, dictNeedTimeKey
    """
    Clash 代理节点管理器，用于自动轮询切换指定代理组下的有效节点。
    """
    def _get_group_with_most_nodes(self):
        """内部方法：获取包含节点数量最多的代理组名称"""
        proxies_data = self._get_proxies()

        if not proxies_data:
            print("❌ 无法获取代理数据，默认代理组将设置为 None。")
            return None

        max_nodes = 0
        largest_group_name = None

        # 遍历所有数据，寻找包含 "all" 键且长度最大的项
        for name, info in proxies_data.items():
            if "all" in info:
                node_count = len(info["all"])
                if node_count > max_nodes:
                    max_nodes = node_count
                    largest_group_name = name

        return largest_group_name
    def __init__(self, host="127.0.0.1", port=9097, secret="MyClash123"):
    # def __init__(self, host="127.0.0.1", port=9097, secret="MyClash123", default_group="良心云"):

        # 基础配置
        self.host = host
        self.port = port
        self.secret = secret


        self.base_url = f"http://{self.host}:{self.port}"
        self.headers = {"Authorization": f"Bearer {self.secret}"}

        self.default_group = self._get_group_with_most_nodes()
        # 需要完全匹配排除的节点名称
        self.exact_excludes = {
            "回家页:https://suying77.net",
            "回家页：https://suying77.net",
            "故障转移",
            self.default_group,  # 把组名本身也排除掉
            "🇭🇰 HK-自动选择",
            "🇯🇵 JP-自动选择",
            "🇸🇬 SG-自动选择",
            "🇹🇼 TW-自动选择"
        }

        # 只要名字里包含这些词，就排除掉
        self.keyword_excludes = ["台湾", "回家页"]
        # self.keyword_excludes = ["回家页"]

    def _is_valid_node(self, node_name, proxies_data):
        """判断节点是否为可用节点（看名字 + 看死活）"""
        # 1. 第一关：名字过滤
        if node_name in self.exact_excludes:
            return False
        for kw in self.keyword_excludes:
            if kw in node_name:
                return False

        # 2. 第二关：状态过滤 (排除 Error/Timeout 的节点)
        node_info = proxies_data.get(node_name)
        if node_info:
            history = node_info.get("history", [])
            # 如果有测速历史，检查最后一次的测速结果
            if history:
                last_test = history[-1]
                delay = last_test.get("delay", 0)
                # Clash API 中，delay == 0 代表测速失败 (Error)
                if delay == 0:
                    return False

        return True

    def _get_proxies(self):
        """获取 Clash 所有的代理数据（内部方法）"""
        try:
            r = requests.get(f"{self.base_url}/proxies", headers=self.headers, timeout=3)
            r.raise_for_status()
            return r.json().get("proxies", {})
        except Exception as e:
            print(f"❌ 连接失败：{e}")
            return None

        # def _is_valid_node(self, node_name):
        #     """判断节点是否为可用节点（非排除节点）"""
        #     if node_name in self.exact_excludes:
        #         return False
        #     for kw in self.keyword_excludes:
        #         if kw in node_name:
        #             return False
        #     return True

    def switch_to_next_node(self, group_name=None):
        """
        切换到当前组的下一个可用节点
        :param group_name: 代理组名称，如果不传则使用初始化时的 default_group
        :return: 切换成功返回 True，否则返回 False
        """
        target_group = group_name or self.default_group
        proxies_data = self._get_proxies()

        if not proxies_data:
            return False

        # 获取指定策略组的信息
        group_info = proxies_data.get(target_group)
        if not group_info or "all" not in group_info:
            print(f"❌ 找不到代理组 [{target_group}] 或该组没有节点列表。")
            return False

        all_nodes = group_info["all"]
        current_node = group_info.get("now")

        # 💡 修复点：将 proxies_data 传进去，用于判断节点的 delay
        valid_nodes = [node for node in all_nodes if self._is_valid_node(node, proxies_data)]

        if not valid_nodes:
            print(f"❌ 代理组 [{target_group}] 过滤后，没有找到任何存活且有效的节点！")
            return False

        # 计算下一个节点的索引
        next_index = 0
        if current_node in valid_nodes:
            current_index = valid_nodes.index(current_node)
            next_index = (current_index + 1) % len(valid_nodes)
        else:
            print(f"⚠️ 当前节点 [{current_node}] 不在有效列表中，将默认切换到第一个可用节点。")

        target_node = valid_nodes[next_index]

        # 执行切换请求
        try:
            url = f"{self.base_url}/proxies/{target_group}"
            res = requests.put(url, json={"name": target_node}, headers=self.headers, timeout=3)
            res.raise_for_status()
            print(f"✅ 切换成功！")
            print(f"代理组：{target_group} | 已从：{current_node} -> 切换至：{target_node}")
            return True
        except Exception as e:
            print(f"❌ 请求切换时发生错误：{e}")
            return False





# ==========================================
# 外部调用示例（如果被其他文件 import，这部分不会执行）
# ==========================================
if __name__ == "__main__":
    # 1. 实例化类 (如果配置有变，可以直接传参，比如：manager = ClashProxyManager(port=9090, secret="new_secret"))
    manager = ClashProxyManager()

    for i in range(6):
        print(f"\n--- 第 {i + 1} 次切换 ---")
        manager.switch_to_next_node()

    print("\n=== 循环切换结束 ===")