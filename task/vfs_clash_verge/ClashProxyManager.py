import os
import time
import requests


class ClashProxyManager:

    """
    Clash 代理节点管理器，用于自动轮询切换指定代理组下的有效节点。
    """
    # def __init__(self, host="127.0.0.1", port=9097, secret="MyClash123", default_group="狗狗加速.com"):
    # def __init__(self, host="127.0.0.1", port=9097, secret="MyClash123", default_group="良心云"):
    # def __init__(self, host="127.0.0.1", port=9097, secret="MyClash123"):
    # def __init__(self, host="127.0.0.1", port=9097, secret="", default_group="节点选择"):
    def __init__(self, host="127.0.0.1", port=9097, secret="MyClash123"):

        # 基础配置
        self.host = host
        self.port = port
        self.secret = secret

        self.base_url = f"http://{self.host}:{self.port}"
        self.headers = {"Authorization": f"Bearer {self.secret}"}
        self.default_group = os.getenv('CLASH_PROXY_GROUP') or self._get_group_with_most_nodes()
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
        self.keyword_excludes = ["REJECT", "回家页"]
        self.print_all_groups()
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

    def print_all_groups(self):
        """打印所有可用的代理组名称及其包含的节点数量"""
        proxies_data = self._get_proxies()

        if not proxies_data:
            print("❌ 无法获取代理数据，请检查连接或配置。")
            return False

        print("\n=== 可用的代理组列表 ===")
        group_count = 0

        # 遍历所有数据，利用现有代码逻辑：存在 "all" 属性的被视为代理组
        for name, info in proxies_data.items():
            if "all" in info:
                group_count += 1
                node_count = len(info["all"])
                current_node = info.get("now", "无")
                print(f"[{group_count}] 组名: {name} | 节点数: {node_count} | 当前节点: {current_node}")

        print(f"=======================\n共找到 {group_count} 个代理组。\n")
        return True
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
    def _get_proxies(self):
        """获取 Clash 所有的代理数据（内部方法）"""
        try:
            r = requests.get(f"{self.base_url}/proxies", headers=self.headers, timeout=3)
            r.raise_for_status()
            return r.json().get("proxies", {})
        except Exception as e:
            print(f"❌ 连接失败：{e}")
            return None

    def enable_proxy(self):
        """开启代理 (切换为 rule 规则模式)"""
        try:
            url = f"{self.base_url}/configs"
            res = requests.patch(url, json={"mode": "rule"}, headers=self.headers, timeout=3)
            res.raise_for_status()
            print("✅ 代理已开启 (Rule 模式)")
            return True
        except Exception as e:
            print(f"❌ 开启代理失败：{e}")
            return False

    def disable_proxy(self):
        """关闭代理 (切换为 direct 直连模式)"""
        try:
            url = f"{self.base_url}/configs"
            res = requests.patch(url, json={"mode": "direct"}, headers=self.headers, timeout=3)
            res.raise_for_status()
            print("✅ 代理已关闭 (Direct 模式)")
            return True
        except Exception as e:
            print(f"❌ 关闭代理失败：{e}")
            return False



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


    for i in range(1):
        print(f"\n--- 第 {i + 1} 次切换 ---")
        manager.switch_to_next_node()

    print("\n=== 循环切换结束 ===")
