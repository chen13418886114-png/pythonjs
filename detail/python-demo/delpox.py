import requests
import time
class TgeBrowserAPI:
  def __init__(self, base_url="http://127.0.0.1:50326", token=None):
    self.base_url = base_url
    self.headers = {
      'Authorization': f'Bearer {token}',
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) '
                    'AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Safari/537.36',
      'Content-Type': 'application/json',
    }
  def del_prox(self, prox_id):
        response = requests.delete(f'{self.base_url}/api/proxies/{prox_id}', headers=self.headers)
        return response.json()
  def list_proxies(self, current=1, page_size=20):
    response = requests.get(
      f'{self.base_url}/api/proxies/list?current={current}&pageSize={page_size}',
      headers=self.headers
    )
    return response.json()

def main():
    # ⚠️ 建议：不要将真实的 Token 明文写在代码里，实际使用时可以从环境变量读取
    token = "asp_5872d2a12f6054c4a81e9c52c2f4b46e4e35fefce862e5a9"
    api = TgeBrowserAPI(token=token)

    print("\n=== 查询代理列表并循环删除 ===")

    # 1. 获取代理列表 (现在返回的是字典了)
    proxy_res = api.list_proxies(current=1, page_size=100)  # 可以把 pageSize 调大，一次性多拿点

    # 2. 安全检查：确保请求成功且 data 字段存在
    if proxy_res.get("success") and proxy_res.get("data"):
        proxy_list = proxy_res["data"]
        total_proxies = len(proxy_list)
        print(f"✅ 成功获取代理列表，共找到 {total_proxies} 个代理。")

        # 3. 开始循环提取 proxyId 并删除
        for index, proxy_info in enumerate(proxy_list, start=1):
            proxy_id = proxy_info.get("proxyId")

            if proxy_id:
                print(f"[{index}/{total_proxies}] 正在删除代理，proxyId: {proxy_id} ...")

                # 调用删除接口
                del_res = api.del_prox(proxy_id)
                print(f"   -> 删除结果: {del_res}")

                # 🛡️ 防御性编程：每次删除后稍微停顿一下，防止并发过高被服务器防火墙拦截 (HTTP 429 Too Many Requests)
                time.sleep(0.5)
            else:
                print(f"[{index}/{total_proxies}] ⚠️ 该条数据未找到 proxyId，跳过。")

    else:
        print("❌ 未获取到代理数据，或者接口返回失败：", proxy_res)


if __name__ == '__main__':
    main()