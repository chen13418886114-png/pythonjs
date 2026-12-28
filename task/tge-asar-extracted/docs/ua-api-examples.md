# UA 生成接口对接示例

## 接口地址

### UA 接口

| 接口               | 方法 | 说明                       |
| ------------------ | ---- | -------------------------- |
| `/api/ua/random`   | GET  | 单条随机 UA                |
| `/api/ua/generate` | GET  | 批量生成 UA（最多 100 条） |

### 浏览器环境接口

| 接口                              | 方法 | 说明             |
| --------------------------------- | ---- | ---------------- |
| `/api/browser/create`             | POST | 创建环境         |
| `/api/browser/start`              | POST | 启动环境         |
| `/api/browser/stop`               | POST | 关闭环境         |
| `/api/browser/stop-all`           | POST | 批量关闭所有环境 |
| `/api/browser/delete`             | POST | 删除环境         |
| `/api/browser/delete/batch`       | POST | 批量删除环境     |
| `/api/browser/cache/delete`       | POST | 删除环境缓存     |
| `/api/browser/batch/delete-cache` | POST | 批量删除环境缓存 |

---

## 参数说明

| 参数             | 类型   | 必填 | 默认值   | 说明                                                             |
| ---------------- | ------ | ---- | -------- | ---------------------------------------------------------------- |
| `platform`       | string | 否   | `mixed`  | 平台：`android` / `ios` / `mixed`（70% Android, 30% iOS）        |
| `count`          | number | 否   | `1`      | 生成数量（仅 `/generate`），范围 1-100                           |
| `androidVersion` | string | 否   | -        | Android 版本，如 `14`，支持 9-16                                 |
| `iosVersion`     | string | 否   | -        | iOS 版本，如 `18`，支持 11、12、13、14、15、16、17、18、26       |
| `chromeVersion`  | number | 否   | -        | Chrome 主版本号，范围 100-151                                    |
| `mobileDeviceId` | number | 否   | -        | 指定设备 ID（≥0），UA 固定使用该机型；见「设备标识与机型锁定」   |
| `excludeModels`  | string | 否   | -        | 排除机型，逗号分隔，最多 100 项；见「机型排除（excludeModels）」 |
| `type`           | string | 否   | `wechat` | UA 类型：`wechat` / `chrome` / `safari` / `uc` / `qq` / `app`    |

> ⚠️ `type=app` 仅支持 Android 平台，同时指定 `iosVersion` 会返回 400 错误。
> ⚠️ 设备 ID 仅在平台内唯一（`100`/`101`/`102` 在 Android 与 iOS 各有一台）。
> 传 `mobileDeviceId` 时请同时给出 `platform` 或 `androidVersion`/`iosVersion`；
> `platform=mixed` 且无版本参数时按 Android 解析，此时传 iOS 专属 ID 会返回 400。

---

## 设备标识与机型锁定

UA 响应会带回设备标识，可直接回传给 `/api/browser/create` 的 `fingerprint.mobileDeviceId`，
使**环境指纹与 UA 指向同一台机型与分辨率**。

| 字段             | 说明                                               |
| ---------------- | -------------------------------------------------- |
| `mobileDeviceId` | 设备 ID（`device-data.json` 主键，平台内唯一）     |
| `model`          | UA 中实际出现的机型标识（Android 优先 `ua_model`） |
| `resolution`     | 指纹使用的逻辑分辨率，如 `360x783`                 |
| `uaResolution`   | 设备物理分辨率，如 `1080*2350`                     |

- `/ua/generate`、`/ua/random` 的每条 UA 都带上述四个字段；批量接口顶层 `mobileDeviceId`
  仅在显式指定时回显，未指定为 `null`。
- `/api/browser/create`、`/api/browser/update` 成功响应也会回显实际命中的
  `mobileDeviceId` / `mobileDeviceName` / `model` / `resolution`。
- `fingerprint.mobileDeviceId` 与顶层 `mobileDeviceId` 都接受，前者优先；
  `update` 指定新的 `mobileDeviceId` 时会同步重算 UA（避免"分辨率换了、UA 机型还是旧的"）。
- 指定机型时版本参数需与该机型兼容：不兼容时会回落到该机型的真实支持版本
  （如给 `iPhone 11` 指定 `iosVersion=26` 会回落到它支持的版本）。

---

## 机型排除（excludeModels）

需要**避开某些机型**时（例：排除日本本土机型、某批次测试机），传 `excludeModels`：

```
excludeModels=Sony,Kyocera,KDDI,LT,SkyDevices,SG,SKY
```

每个逗号分隔项按下述**三种粒度之一**匹配（大小写不敏感，自动去首尾空白）：

| 写法         | 粒度       | 匹配规则                                               | 示例命中         |
| ------------ | ---------- | ------------------------------------------------------ | ---------------- |
| `Sony`       | 品牌名     | 设备名首个空格前的品牌等于该项                         | 7 台 Sony        |
| `Sony 702SO` | 完整设备名 | 设备名完全相等（含空格，需 URL 编码为 `Sony%20702SO`） | 1 台             |
| `SM-G991B`   | 机型标识   | `ua_model` 完全相等                                    | 2 台（S21 系列） |

规则要点：

- **未命中任何设备的项会被忽略，不报错**——便于 Android / iOS 共用一份排除清单
  （如 `platform=ios` 下传 `Sony` 仍然 200）。是否生效用响应 `excludeMatched` 核对：
  **为 `0` 说明清单一项都没命中，通常是拼写错误**。
- 排除只作用于**随机选取**路径。若同时用 `mobileDeviceId` 显式指定了被排除的机型，
  返回 `400`（`mobileDeviceId X 已被 excludeModels 排除`），避免产出与预期不符的机型。
- 排除后某平台机型池为空时：`platform` 显式指定该平台 → `400`；
  `platform=mixed` → 自动退回到另一个非空平台。
- 参数上限：最多 100 项、每项不超过 64 字符，且**不能重复传参**（`?a=1&a=2` 形式会 400）。

响应新增字段（`/ua/generate` 与 `/ua/random` 都有）：

| 字段             | 类型           | 说明                                                 |
| ---------------- | -------------- | ---------------------------------------------------- |
| `excludeModels`  | string[]\|null | 归一化（小写、去重）后实际生效的排除项               |
| `excludeMatched` | number         | 规则在设备库全量 1992 台中命中的设备数；`0` = 未生效 |

```bash
# 排除日本市场相关机型（Sony 7 台 / LT 7 台 / KDDI 3 台 / Kyocera 2 台 / SkyDevices 2 台 /
# SG 1 台 / SKY 1 台，合计 23 台。其中 KDDI、SG、SKY 为运营商定制标识）
curl "http://127.0.0.1:50326/api/ua/random?platform=android&excludeModels=Sony,Kyocera,KDDI,LT,SkyDevices,SG,SKY"

# 只排除某个具体机型（按 ua_model）
curl "http://127.0.0.1:50326/api/ua/random?platform=android&excludeModels=SM-G991B"

# 批量：整批都不会出现被排除品牌
curl "http://127.0.0.1:50326/api/ua/generate?platform=android&count=50&excludeModels=Sony"
```

---

## UA 类型说明

| 类型     | 说明                                | 平台        | 返回字段                    |
| -------- | ----------------------------------- | ----------- | --------------------------- |
| `wechat` | 微信内置浏览器 UA（默认）           | Android/iOS | `wechatVersion`, `network`  |
| `chrome` | Chrome 浏览器 UA                    | Android/iOS | `browser`, `browserVersion` |
| `safari` | Safari 浏览器 UA                    | iOS         | `browser`, `browserVersion` |
| `uc`     | UC 浏览器 UA                        | Android/iOS | `browser`, `browserVersion` |
| `qq`     | QQ 浏览器 UA                        | Android/iOS | `browser`, `browserVersion` |
| `app`    | App 内嵌 WebView UA（纯净 wv 格式） | Android     | `chromeVersion`             |

---

## cURL 示例

### 随机生成微信 UA

```bash
# 混合平台（默认）
curl "http://localhost:50326/api/ua/random"

# 指定 Android 版本
curl "http://localhost:50326/api/ua/random?platform=android&androidVersion=14"

# 指定 iOS 版本
curl "http://localhost:50326/api/ua/random?platform=ios&iosVersion=18"
```

### 批量生成

```bash
# 批量生成 50 条微信 UA
curl "http://localhost:50326/api/ua/generate?count=50&type=wechat"

# 批量生成 Android Chrome UA
curl "http://localhost:50326/api/ua/generate?count=100&platform=android&type=chrome"
```

### 浏览器 UA

```bash
# Chrome 浏览器
curl "http://localhost:50326/api/ua/random?type=chrome"

# Safari 浏览器（iOS）
curl "http://localhost:50326/api/ua/random?type=safari&platform=ios"

# UC 浏览器
curl "http://localhost:50326/api/ua/random?type=uc"

# QQ 浏览器
curl "http://localhost:50326/api/ua/random?type=qq"
```

### App WebView UA

```bash
# Android WebView（App 内嵌浏览器）
curl "http://localhost:50326/api/ua/random?type=app&platform=android"

# 指定 Android 版本
curl "http://localhost:50326/api/ua/random?type=app&androidVersion=14"

# ❌ 错误：app 类型不支持 iOS
curl "http://localhost:50326/api/ua/random?type=app&iosVersion=18"
# 返回: {"success":false,"message":"app 类型仅支持 Android 平台，请勿同时指定 iosVersion"}
```

---

## Python 示例

### 单条随机 UA

```python
import requests

def get_random_ua(platform=None, ua_type='wechat', android_version=None, ios_version=None):
    """获取单条随机 UA"""
    url = "http://localhost:50326/api/ua/random"
    params = {'type': ua_type}

    if platform:
        params['platform'] = platform
    if android_version:
        params['androidVersion'] = android_version
    if ios_version:
        params['iosVersion'] = ios_version

    response = requests.get(url, params=params)
    result = response.json()

    if result['success']:
        return result['data']
    else:
        raise Exception(result.get('message', '生成失败'))


# 使用示例
ua_data = get_random_ua()
print(f"平台: {ua_data['platform']}")
print(f"设备: {ua_data['deviceName']}")
print(f"UA: {ua_data['ua']}")
```

### 批量生成 UA

```python
import requests

def batch_generate_ua(count=10, platform=None, ua_type='wechat', android_version=None, ios_version=None):
    """批量生成 UA"""
    url = "http://localhost:50326/api/ua/generate"
    params = {
        'count': count,
        'type': ua_type
    }

    if platform:
        params['platform'] = platform
    if android_version:
        params['androidVersion'] = android_version
    if ios_version:
        params['iosVersion'] = ios_version

    response = requests.get(url, params=params)
    result = response.json()

    if result['success']:
        return result['data']['userAgents']
    else:
        raise Exception(result.get('message', '生成失败'))


# 使用示例
# 生成 10 条 Android 微信 UA
uas = batch_generate_ua(count=10, platform='android', android_version='14')
for i, ua in enumerate(uas, 1):
    print(f"{i}. {ua['deviceName']} - {ua['osVersion']}")
    print(f"   {ua['ua']}")
```

### 生成浏览器 UA

```python
import requests

def get_browser_ua(ua_type='chrome', platform=None, ios_version=None):
    """获取浏览器 UA"""
    url = "http://localhost:50326/api/ua/random"
    params = {'type': ua_type}

    if platform:
        params['platform'] = platform
    if ios_version:
        params['iosVersion'] = ios_version

    response = requests.get(url, params=params)
    result = response.json()

    if result['success']:
        return result['data']
    else:
        raise Exception(result.get('message', '生成失败'))


# 使用示例
# Chrome UA
chrome_ua = get_browser_ua(ua_type='chrome', platform='android')
print(f"Chrome: {chrome_ua['browser']} {chrome_ua['browserVersion']}")

# Safari UA
safari_ua = get_browser_ua(ua_type='safari', platform='ios', ios_version='18')
print(f"Safari: {safari_ua['browser']} {safari_ua['browserVersion']}")
```

### 生成 App WebView UA

```python
import requests

def get_app_ua(android_version=None):
    """获取 App 内嵌 WebView UA（仅 Android）"""
    url = "http://localhost:50326/api/ua/random"
    params = {'type': 'app', 'platform': 'android'}

    if android_version:
        params['androidVersion'] = android_version

    response = requests.get(url, params=params)
    result = response.json()

    if result['success']:
        return result['data']
    else:
        raise Exception(result.get('message', '生成失败'))


# 使用示例
app_ua = get_app_ua(android_version='14')
print(f"设备: {app_ua['deviceName']}")
print(f"Chrome: {app_ua['chromeVersion']}")
print(f"UA: {app_ua['ua']}")
```

### 完整示例脚本

```python
import requests

# API 配置
BASE_URL = "http://localhost:50326"
API_KEY = "YOUR_API_KEY"  # 替换为你的 API Key

HEADERS = {
    "Authorization": f"Bearer {API_KEY}",
    "Content-Type": "application/json"
}


def generate_ua(platform='android', ua_type='wechat', android_version=None, ios_version=None):
    """生成 UA"""
    params = {'type': ua_type}
    if platform:
        params['platform'] = platform
    if android_version:
        params['androidVersion'] = android_version
    if ios_version:
        params['iosVersion'] = ios_version

    response = requests.get(f"{BASE_URL}/api/ua/random", params=params)
    return response.json()['data']


def create_browser(name, ua_data, proxy=None):
    """创建浏览器环境"""
    # 根据平台设置默认值
    os_type = ua_data['platform']  # Android / iOS

    fingerprint = {
        "os": os_type,
        "userAgent": ua_data['ua'],
        "randomFingerprint": False,
        # 内核版本（服务器支持: 131,133,135,137,139,141,143,145,146,147,148,149）
        "kernel": "148",
        # 平台版本
        "platformVersion": int(ua_data['osVersion']),
        # 语言和时区
        "language": "zh-CN",
        "languageBaseIp": True,
        "uiLanguage": "zh-CN",
        "uiLanguageBaseIp": True,
        "timezoneBaseIp": True,
        "geolocationBaseIp": True,
        # 指纹配置
        "canvas": True,
        "audioContext": True,
        "speechVoices": True,
        "clientRects": True,
        # 其他
        "hardwareAcceleration": True,
        "doNotTrack": True,
    }

    data = {
        "browserName": name,
        "fingerprint": fingerprint
    }

    if proxy:
        data["proxy"] = proxy

    response = requests.post(f"{BASE_URL}/api/browser/create", headers=HEADERS, json=data)
    result = response.json()

    if result['success']:
        return result['data']
    else:
        raise Exception(f"创建失败: {result.get('message')}")


def start_browser(env_id):
    """启动浏览器环境"""
    response = requests.post(f"{BASE_URL}/api/browser/start", headers=HEADERS, json={
        "envId": env_id
    })
    result = response.json()

    if result['success']:
        return result['data']
    else:
        raise Exception(f"启动失败: {result.get('message')}")


def stop_browser(env_id):
    """关闭浏览器环境"""
    response = requests.post(f"{BASE_URL}/api/browser/stop", headers=HEADERS, json={
        "envId": env_id
    })
    result = response.json()

    if result['success']:
        return result['data']
    else:
        raise Exception(f"关闭失败: {result.get('message')}")


def delete_cache(env_id):
    """删除环境缓存"""
    response = requests.post(f"{BASE_URL}/api/browser/cache/delete", headers=HEADERS, json={
        "envId": env_id
    })
    result = response.json()

    if result['success']:
        return result['data']
    else:
        raise Exception(f"删除缓存失败: {result.get('message')}")


def delete_browser(env_id, permanent=False):
    """
    删除浏览器环境
    :param env_id: 环境 ID
    :param permanent: 是否永久删除（默认 False，移入回收站）
    """
    response = requests.post(f"{BASE_URL}/api/browser/delete", headers=HEADERS, json={
        "envId": env_id,
        "permanent": permanent
    })
    result = response.json()

    if result['success']:
        return result['data']
    else:
        raise Exception(f"删除失败: {result.get('message')}")


def main():
    print("=== 生成 UA → 创建环境 → 启动浏览器 → 关闭 → 清缓存 → 删除 ===\n")

    # 1. 生成 UA
    print("1. 生成 Android 微信 UA")
    ua_data = generate_ua(platform='android', android_version='14', ua_type='wechat')
    print(f"   设备: {ua_data['deviceName']}")
    print(f"   UA: {ua_data['ua'][:60]}...")
    print()

    # 2. 创建浏览器环境
    print("2. 创建浏览器环境")
    env_result = create_browser(
        name=f"微信 - {ua_data['deviceName']}",
        ua_data=ua_data,
        proxy={
            "protocol": "socks5",
            "host": "proxy.example.com",
            "port": 1080,
            "username": "user123",
            "password": "pass123"
        }
    )
    env_id = env_result['envId']
    print(f"   环境 ID: {env_id}")
    print()

    # 3. 启动浏览器
    print("3. 启动浏览器")
    start_result = start_browser(env_id)
    print(f"   WebSocket: {start_result['ws']}")
    print(f"   HTTP 调试: {start_result['http']}")
    print(f"   端口: {start_result['port']}")
    print()

    # 4. 关闭环境
    print("4. 关闭浏览器环境")
    stop_browser(env_id)
    print(f"   环境 {env_id} 已关闭")
    print()

    # 5. 删除缓存
    print("5. 删除环境缓存")
    delete_cache(env_id)
    print(f"   环境 {env_id} 缓存已清理")
    print()

    # 6. 删除环境
    print("6. 删除环境（移入回收站）")
    delete_browser(env_id, permanent=False)
    print(f"   环境 {env_id} 已删除")
    print()

    print("✅ 完成！")


if __name__ == '__main__':
    main()
```

---

## 响应格式

### 微信 UA 响应

```json
{
  "success": true,
  "data": {
    "ua": "Mozilla/5.0 (Linux; Android 15; SM-S928B Build/AP1A.240305.019; wv) ...",
    "platform": "Android",
    "deviceName": "Samsung Galaxy S25 Ultra",
    "osVersion": "15",
    "wechatVersion": "8.0.75",
    "network": "5G",
    "mobileDeviceId": 1234,
    "model": "SM-S928B",
    "resolution": "412x891",
    "uaResolution": "1440*3120",
    "excludeModels": null,
    "excludeMatched": 0
  }
}
```

### 浏览器 UA 响应

```json
{
  "success": true,
  "data": {
    "ua": "Mozilla/5.0 (Linux; Android 14; SM-G991B Build/UP1A.231005.007) ...",
    "platform": "Android",
    "deviceName": "Samsung Galaxy S21",
    "osVersion": "14",
    "browser": "Chrome",
    "browserVersion": "136.0.7103.42"
  }
}
```

### App WebView UA 响应

```json
{
  "success": true,
  "data": {
    "ua": "Mozilla/5.0 (Linux; Android 14; SM-G991B Build/UP1A.231005.007; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/136.0.7103.42 Mobile Safari/537.36",
    "platform": "Android",
    "deviceName": "Samsung Galaxy S21",
    "osVersion": "14",
    "chromeVersion": "136.0.7103.42"
  }
}
```

### 批量响应

```json
{
  "success": true,
  "data": {
    "count": 5,
    "type": "wechat",
    "platform": "android",
    "androidVersion": "14",
    "mobileDeviceId": null,
    "excludeModels": ["sony"],
    "excludeMatched": 7,
    "userAgents": [
      {
        "ua": "Mozilla/5.0 (Linux; Android 14; SM-G991B Build/UP1A.231005.007; wv) ...",
        "platform": "Android",
        "deviceName": "Samsung Galaxy S21",
        "osVersion": "14",
        "wechatVersion": "8.0.75",
        "network": "5G",
        "mobileDeviceId": 321,
        "model": "SM-G991B",
        "resolution": "360x800",
        "uaResolution": "1080*2400"
      }
    ]
  }
}
```

### 错误响应

```json
{
  "success": false,
  "message": "不支持的 Android 版本: 20，可选: 9, 10, 11, 12, 13, 14, 15, 16"
}
```

```json
{
  "success": false,
  "message": "app 类型仅支持 Android 平台，请勿同时指定 iosVersion"
}
```

---

## 支持的平台版本

### Android

| 版本 | 说明          |
| ---- | ------------- |
| 9    | Android 9 Pie |
| 10   | Android 10    |
| 11   | Android 11    |
| 12   | Android 12    |
| 13   | Android 13    |
| 14   | Android 14    |
| 15   | Android 15    |
| 16   | Android 16    |

### iOS

| 版本 | 说明                    |
| ---- | ----------------------- |
| 11   | iOS 11 (iPhone 7/8/X)   |
| 12   | iOS 12 (iPhone XS/XR)   |
| 13   | iOS 13 (iPhone 11 系列) |
| 14   | iOS 14 (iPhone 12 系列) |
| 15   | iOS 15 (iPhone 13 系列) |
| 16   | iOS 16 (iPhone 14 系列) |
| 17   | iOS 17 (iPhone 15 系列) |
| 18   | iOS 18 (iPhone 16 系列) |
| 26   | iOS 26 (iPhone 17 系列) |

### Chrome

支持 70-149 版本，每个 Android 版本对应不同的 Chrome 版本池。

---

## UA 格式说明

### 微信 UA (Android)

```
Mozilla/5.0 (Linux; Android 15; SM-S928B Build/AP1A.240305.019; wv)
AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0
Chrome/136.0.7103.42 Mobile Safari/537.36
XWEB/1368523 MMWEBSDK/20250301 MMWEBID/4821
MicroMessenger/8.0.75.2835(0x28004b8a) WeChat/arm64
Weixin NetType/5G Language/zh_CN ABI/arm64
```

### 微信 UA (iOS)

```
Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)
AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/22A3354
MicroMessenger/8.0.75(0x28004b8a)
NetType/WIFI Language/zh_CN
```

### Chrome UA (Android)

```
Mozilla/5.0 (Linux; Android 14; SM-G991B Build/UP1A.231005.007)
AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.7103.42 Mobile Safari/537.36
```

### Safari UA (iOS)

```
Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)
AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0
Mobile/22A3354 Safari/604.1
```

### App WebView UA (Android)

```
Mozilla/5.0 (Linux; Android 14; SM-G991B Build/UP1A.231005.007; wv)
AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0
Chrome/136.0.7103.42 Mobile Safari/537.36
```

> 💡 App WebView UA 特征：包含 `wv` 标记和 `Version/4.0`，但不含 `MicroMessenger`/`QQBrowser`/`UCBrowser` 等浏览器标记。适用于 App 内嵌浏览器（如 WebView、SFSafariViewController）。
