import json
import requests

class Robbit:
    def send_wechat_work_message(self, webhook_url, msg):
        webhook_url = 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=b50762ea-394d-48b6-915c-3e1ba8ef7cf5'
        """
        通过企业微信机器人发送消息

        :param webhook_url: 企业微信机器人的Webhook URL
        :param msg: 要发送的消息内容
        """
        headers = {'Content-Type': 'application/json'}
        data = {
            "msgtype": "text",
            "text": {
                "content": msg,
                "mentioned_list": ["@all"]  # 可以@所有人，或指定成员的userid
            }
        }
        response = requests.post(webhook_url, headers=headers, data=json.dumps(data))
        print(response.text)




# 使用示例



if __name__ == '__main__':
    robbit = Robbit()
    webhook_url = 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=b50762ea-394d-48b6-915c-3e1ba8ef7cf5'
    message = '申请人数：1, 2-最快申请时间：08/19/2024 00:00:00,'
    robbit.send_wechat_work_message(webhook_url, message)

