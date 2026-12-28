import requests

def create_browser():
    url = "http://127.0.0.1:50326/api/browser/create"
    headers = {
        "Authorization": "Bearer asp_1f55e11a34cad2a862a34546f594e1a1bc6b797c4a9b6818",
        "Content-Type": "application/json"
    }
    data = {
        "browserName": "Facebook营销环境",
        "groupId": None,
        "proxy": {
            "protocol": "socks5",
            "host": "proxy.example.com",
            "port": 1080,
            "username": "user123",
            "password": "pass123",
            "timezone": "America/New_York"
        },
        "fingerprint": {
          "os": "Windows",
          "platformVersion": 11,
          "kernel": "135",
          "userAgent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.9.2537 Safari/537.36",
          "canvas": True,
          "speechVoices": True,
          "clientRects": True,
          "fonts": ["Arial", "Courier New"],
          "disableTLS": [],
          "resolution": "1920x1080",
          "ram": 8,
          "cpu": 4,
          "language": "en-US",
           "languageBaseIp": True,
          "timezone": "Europe/Amsterdam",
          "timezoneBaseIp": True,
          "hardwareAcceleration": True,
          "disableSandbox": False,
          "startupParams": "",
          "deviceName": "DESKTOP-ABCD",
          "portScanProtection": ""
        },
        "startInfo": {
          "startPage": {
            "mode": "custom",
            "value": [
                "https://www.baidu.com"
            ]
          },
          "otherConfig": {
            "openConfigPage": False,
            "checkPage": True,
            "extensionTab": True
          }
        }
    }

    response = requests.post(url, headers=headers, json=data)
    return response.json()

main_browser = create_browser()
# import requests
#
# headers = {
#     'Authorization': 'Bearer asp_1f55e11a34cad2a862a34546f594e1a1bc6b797c4a9b6818',
#     'Content-Type': 'application/json'
# }
#
# response = requests.get(
#     'http://127.0.0.1:50326/api/status',
#     headers=headers
# )
# print(response.json())