from curl_cffi import requests
import json

import zmail
from bs4 import BeautifulSoup
from Crypto.Cipher import AES
from Crypto.Util.Padding import pad, unpad
from datetime import datetime, timedelta
from Crypto.Random import get_random_bytes
import time
import binascii
class autoClass:


    def getProxRequest123(self, finStrPorx):
        print('品赞')
        server = ''
        if finStrPorx is not None:
            server = finStrPorx
        else:
            url = 'https://service.ipzan.com/core-extract?num=1&no=20240828647417314587&minute=1&repeat=1&pool=quality&secret=als8qerohb8qkm'

            response = requests.get(url)
            if len(response.text.split(':')) == 2:
                server = response.text


            else:
                parsed_data = json.loads(response.text)
                parsed_data = parsed_data['message']
                parsed_data = str(parsed_data)
                start_index = parsed_data.find("请先将") + len("请先将")
                end_index = parsed_data.find("加入到白名单再进行提取")
                ip_address = parsed_data[
                             start_index:end_index].strip()  # 使用strip()去除可能的前后空格
                print(ip_address)
                now = datetime.now()

                # 将当前时间转换为时间戳
                timestamp = now.timestamp()
                timestamp = str(timestamp).split('.')[0]

                # 假设密钥是有效的AES密钥（这里只是一个示例）

                signstr = f'Visa1288@:als8qerohb8qkm:{timestamp}'
                print(signstr)
                # 要加密的数据（需要先编码为字节串）
                data = signstr.encode('utf-8')

                # 使用PKCS#7填充数据
                padded_data = pad(data, AES.block_size)

                # 创建AES对象（使用ECB模式）
                cipher = AES.new(b'hvhkomiop476djsa', AES.MODE_ECB)

                # 加密数据
                encrypted = cipher.encrypt(padded_data)

                # 将加密后的字节串转换为十六进制字符串
                encrypted_hex = binascii.hexlify(encrypted).decode('ascii')
                url = f'https://service.ipzan.com/whiteList-add?no=20240828647417314587&sign={encrypted_hex}&ip={ip_address}&replace=1'
                resp = requests.get(url)
                print(resp.text)
                url = 'https://service.ipzan.com/core-extract?num=1&no=20240828647417314587&minute=1&repeat=1&pool=quality&secret=als8qerohb8qkm'

                response = requests.get(url)
                server = response.text




        print(server)


        return server

    def getProxRequest6(self, finStrPorx):
        print('品赞')
        server = ''
        if finStrPorx is not None:
            server = finStrPorx
        else:
            # url = 'https://service.ipzan.com/core-extract?num=1&no=20240827361144364301&minute=3&format=txt&repeat=1&pool=quality&secret=56j812ajrpivme8'
            url = 'https://service.ipzan.com/core-extract?num=1&no=20240827361144364301&minute=1&repeat=1&pool=quality&secret=56j812ajrpivme8'

            response = requests.get(url)
            if len(response.text.split(':')) == 2:
                server = response.text


            else:
                parsed_data = json.loads(response.text)
                parsed_data = parsed_data['message']
                parsed_data = str(parsed_data)
                start_index = parsed_data.find("请先将") + len("请先将")
                end_index = parsed_data.find("加入到白名单再进行提取")
                ip_address = parsed_data[
                             start_index:end_index].strip()  # 使用strip()去除可能的前后空格
                print(ip_address)
                now = datetime.now()

                # 将当前时间转换为时间戳
                timestamp = now.timestamp()
                timestamp = str(timestamp).split('.')[0]

                # 假设密钥是有效的AES密钥（这里只是一个示例）

                signstr = f'Visa1288@:56j812ajrpivme8:{timestamp}'
                print(signstr)
                # 要加密的数据（需要先编码为字节串）
                data = signstr.encode('utf-8')

                # 使用PKCS#7填充数据
                padded_data = pad(data, AES.block_size)

                # 创建AES对象（使用ECB模式）
                cipher = AES.new(b'm2fqs2g5orur72oe', AES.MODE_ECB)

                # 加密数据
                encrypted = cipher.encrypt(padded_data)

                # 将加密后的字节串转换为十六进制字符串
                encrypted_hex = binascii.hexlify(encrypted).decode('ascii')
                url = f'https://service.ipzan.com/whiteList-add?no=20240827361144364301&sign={encrypted_hex}&ip={ip_address}&replace=1'
                resp = requests.get(url)
                print(resp.text)
                url = 'https://service.ipzan.com/core-extract?num=1&no=20240827361144364301&minute=3&format=txt&repeat=1&pool=quality&secret=56j812ajrpivme8'

                response = requests.get(url)
                server = response.text




        print(server)
        proxyHost = str(server).split(':')[0]
        proxyPort = str(server).split(':')[1]


        proxyMeta = "http://%(host)s:%(port)s" % {

            "host": proxyHost,
            "port": proxyPort,
        }
        proxies = {
            "http": proxyMeta,
            "https": proxyMeta
        }
        return proxies

    def getProxRequest7(self, finStrPorx):
        print('青橙')
        server = ''
        if finStrPorx is not None:
            server = finStrPorx
        else:

            try:
                response = requests.get('https://myip.ipip.net/')
                st1 = response.text.split(' ')
                st2 = st1[1].split('：')[1]
                print(st2)
                # 3分钟
                requests.get(f'https://proxy.qg.net/whitelist/add?Key=KFCOEL45&IP={st2}')
                # 5分钟
                # requests.get(f'https://proxy.qg.net/whitelist/add?Key=HZRQJ84I&IP={st2}')
                # 15分钟
                # requests.get(f'https://proxy.qg.net/whitelist/add?Key=S5K0LNTW&IP={st2}')

            except BaseException as e:
                print(e)

            # 5分钟
            # url = "https://share.proxy.qg.net/get?key=HZRQJ84I&pool=1"
            # 1分钟

            url = "https://share.proxy.qg.net/get?key=KFCOEL45&num=1&area=&isp=0&format=json&distinct=true"

            # 15分钟

            # url = 'https://share.proxy.qg.net/get?key=S5K0LNTW&num=1&distinct=true'

            response = requests.get(url)

            # 解析JSON
            parsed_data = json.loads(response.text)

            # 获取server的值
            server = parsed_data['data'][0]['server']

        print(server)
        # 15
        # proxyUrl = "http://%(user)s:%(password)s@%(server)s" % {
        #     "user": 'S5K0LNTW',
        #     "password": 'D7EBC5682C35',
        #     "server": server,
        # }
        # 3
        proxyUrl = "http://%(user)s:%(password)s@%(server)s" % {
            "user": 'KFCOEL45',
            "password": '2CD9DA1ADFD9',
            "server": server,
        }
        proxies = {
            "http": proxyUrl,
            "https": proxyUrl,
        }
        return proxies
    def getProxRequest1(self, finStrPorx):
        print('青橙')
        server = ''
        if finStrPorx is not None:
            server = finStrPorx
        else:

            try:
                response = requests.get('https://myip.ipip.net/')
                st1 = response.text.split(' ')
                st2 = st1[1].split('：')[1]
                print(st2)
                # 3分钟
                requests.get(f'https://proxy.qg.net/whitelist/add?Key=CHYWZSRJ&IP={st2}')
                # 5分钟
                # requests.get(f'https://proxy.qg.net/whitelist/add?Key=HZRQJ84I&IP={st2}')
                # 15分钟
                # requests.get(f'https://proxy.qg.net/whitelist/add?Key=S5K0LNTW&IP={st2}')

            except BaseException as e:
                print(e)

            # 5分钟
            # url = "https://share.proxy.qg.net/get?key=HZRQJ84I&pool=1"
            # 3分钟

            url = "https://share.proxy.qg.net/get?key=CHYWZSRJ&num=1&area=&isp=0&format=json&distinct=true"

            # 15分钟

            # url = 'https://share.proxy.qg.net/get?key=S5K0LNTW&num=1&distinct=true'

            response = requests.get(url)

            # 解析JSON
            parsed_data = json.loads(response.text)

            # 获取server的值
            server = parsed_data['data'][0]['server']

        print(server)
        # 15
        # proxyUrl = "http://%(user)s:%(password)s@%(server)s" % {
        #     "user": 'S5K0LNTW',
        #     "password": 'D7EBC5682C35',
        #     "server": server,
        # }
        # 3
        proxyUrl = "http://%(user)s:%(password)s@%(server)s" % {
            "user": 'CHYWZSRJ',
            "password": 'C3F3DC56FB46',
            "server": server,
        }
        proxies = {
            "http": proxyUrl,
            "https": proxyUrl,
        }
        return proxies
    def getProxRequest2(self, finStrPorx):
        print('闪臣')
        server = ''
        if finStrPorx is not None:
            server = finStrPorx
        else:
            url = 'https://sch.shanchendaili.com/api.html?action=get_ip&key=HUc35608613418886114YgEf&time=3&count=1&type=text&textSep=1&only=1'

            response = requests.get(url)
            server = response.text


        print(server)
        proxyHost = str(server).split(':')[0]
        proxyPort = str(server).split(':')[1]

        proxy = "http://%(ip)s:%(port)s" % {
            "ip": proxyHost,
            "port": proxyPort,
        }
        proxies = {

            "http": proxy,
            "https": proxy,
        }

        return proxies


    def getProxRequest9(self, finStrPorx):
        print('星空')
        server = ''
        if finStrPorx is not None:
            server = finStrPorx
        else:
            url = 'http://api2.xkdaili.com/tools/XApi.ashx?apikey=XKE4F79A99F74E4D8F43&qty=1&format=txt&split=s&sign=8847d099815432e8595ee97baab3a286&time=3'

            # url = 'http://api2.xkdaili.com/tools/XApi.ashx?apikey=XKE4F79A99F74E4D8F43&qty=1&format=txt&split=0&sign=8847d099815432e8595ee97baab3a286&time=3'

            response = requests.get(url)
            server = response.text
            server = str(server).split('s')[0]


        print(server)
        proxyHost = str(server).split(':')[0]
        proxyPort = str(server).split(':')[1]

        proxy = "http://%(ip)s:%(port)s" % {
            "ip": proxyHost,
            "port": proxyPort,
        }
        proxies = {

            "http": proxy,
            "https": proxy,
        }


        return proxies

    def getProxRequest3(self, finStrPorx):
        print('比邻')
        server = ''
        if finStrPorx is not None:
            server = finStrPorx
        else:
            url = 'http://api.bilinip.com/GetIPL.aspx?act=get&uid=15186&vkey=c55a8d6a-9d0d-11ef-b875-00163e2b53de&id=&num=1&time=180&plat=1&re=1&type=21&so=1&spl=1&addr=&cuse=12&db=1'
            #
            response = requests.get(url)
            print(response.text)
            if '白名单' in response.text:
                ip = response.text.split('：')[1]
                writeUrl = f'http://www.bilinip.com/IPWhiteList.aspx?uid=15186&ukey=c55a8d67-9d0d-11ef-b875-00163e2b53de&act=add&ip={ip}'
                response = requests.get(writeUrl)
                print(response.text)
                if 'IpOutOfLimit:10' in response.text:
                    time.sleep(30)
                    urlDel = 'http://www.bilinip.com/IPWhiteList.aspx?uid=15186&ukey=c55a8d67-9d0d-11ef-b875-00163e2b53de&act=del&ip=all'
                    response = requests.get(urlDel)
                    print(response.text)
                    time.sleep(30)
                    writeUrl = f'http://www.bilinip.com/IPWhiteList.aspx?uid=15186&ukey=c55a8d67-9d0d-11ef-b875-00163e2b53de&act=add&ip={ip}'
                    response = requests.get(writeUrl)
                    print(response.text)
                time.sleep(10)
                url = 'http://api.bilinip.com/GetIPL.aspx?act=get&uid=15186&vkey=c55a8d6a-9d0d-11ef-b875-00163e2b53de&id=&num=1&time=180&plat=1&re=1&type=21&so=1&spl=1&addr=&cuse=12&db=1'
                #
                response = requests.get(url)
                print(response.text)


            # proxyU = "woainiccl001"
            # proxyP = "Visa1288@"
            proxyU = ""
            proxyP = ""
            # proxyType = "socks5"
            proxyType = "http"

            proxyHost = response.text.split(':')[0]
            proxyPort = response.text.split(':')[1]

            # urllib3.disable_warnings()
            # pip install -U requests[socks]  socks5代理
            if proxyType == "socks5":
                print("socks5")
                if proxyU == "":
                    proxyMeta = "socks5://%(host)s:%(port)s" % {
                        "host": proxyHost,
                        "port": proxyPort,
                    }
                else:
                    proxyMeta = "socks5://%(user)s:%(pass)s@%(host)s:%(port)s" % {
                        "host": proxyHost,
                        "port": proxyPort,
                        "user": proxyU,
                        "pass": proxyP,
                    }
                myproxies = {
                    "http": proxyMeta,
                    "https": proxyMeta
                }
                return myproxies


            else:
                print("http")
                if proxyU == "":
                    proxyMeta = "http://%(host)s:%(port)s" % {
                        "host": proxyHost,
                        "port": proxyPort,
                    }
                else:
                    proxyMeta = "http://%(user)s:%(pass)s@%(host)s:%(port)s" % {
                        "host": proxyHost,
                        "port": proxyPort,
                        "user": proxyU,
                        "pass": proxyP,
                    }
                myproxies = {
                    "http": proxyMeta,
                    "https": proxyMeta
                }
                return myproxies
    def getProxRequest4(self, finStrPorx):
        print('闪臣')
        server = ''
        if finStrPorx is not None:
            server = finStrPorx
        else:
            url = 'https://sch.shanchendaili.com/flow-api.html?action=get_ip&key=HUc35608613418886114YgEf&count=1&type=text&textSep=1'

            response = requests.get(url)
            server = response.text


        print(server)
        proxyHost = str(server).split(':')[0]
        proxyPort = str(server).split(':')[1]

        proxy = "http://%(ip)s:%(port)s" % {
            "ip": proxyHost,
            "port": proxyPort,
        }
        proxies = {

            "http": proxy,
            "https": proxy,
        }

        return proxies

    def getProxRequest5(self, finStrPorx):
        print('比邻')
        server = ''
        if finStrPorx is not None:
            server = finStrPorx
        else:
            url = 'http://api.bilinip.com/GetIPL.aspx?act=get&uid=15186&vkey=c55a8d6a-9d0d-11ef-b875-00163e2b53de&id=&num=1&time=180&plat=1&re=1&type=17&so=1&spl=1&addr=&cuse=12&db=1'
            #
            response = requests.get(url)
            print(response.text)
            if '白名单' in response.text:
                ip = response.text.split('：')[1]
                writeUrl = f'http://www.bilinip.com/IPWhiteList.aspx?uid=15186&ukey=c55a8d67-9d0d-11ef-b875-00163e2b53de&act=add&ip={ip}'
                response = requests.get(writeUrl)
                print(response.text)
                if 'IpOutOfLimit:10' in response.text:
                    time.sleep(30)
                    urlDel = 'http://www.bilinip.com/IPWhiteList.aspx?uid=15186&ukey=c55a8d67-9d0d-11ef-b875-00163e2b53de&act=del&ip=all'
                    response = requests.get(urlDel)
                    print(response.text)
                    time.sleep(30)
                    writeUrl = f'http://www.bilinip.com/IPWhiteList.aspx?uid=15186&ukey=c55a8d67-9d0d-11ef-b875-00163e2b53de&act=add&ip={ip}'
                    response = requests.get(writeUrl)
                    print(response.text)
                time.sleep(10)
                url = 'http://api.bilinip.com/GetIPL.aspx?act=get&uid=15186&vkey=c55a8d6a-9d0d-11ef-b875-00163e2b53de&id=&num=1&time=180&plat=1&re=1&type=21&so=1&spl=1&addr=&cuse=12&db=1'
                #
                response = requests.get(url)
                print(response.text)


            # proxyU = "woainiccl001"
            # proxyP = "Visa1288@"
            proxyU = ""
            proxyP = ""
            # proxyType = "socks5"
            proxyType = "http"

            proxyHost = response.text.split(':')[0]
            proxyPort = response.text.split(':')[1]

            # urllib3.disable_warnings()
            # pip install -U requests[socks]  socks5代理
            if proxyType == "socks5":
                print("socks5")
                if proxyU == "":
                    proxyMeta = "socks5://%(host)s:%(port)s" % {
                        "host": proxyHost,
                        "port": proxyPort,
                    }
                else:
                    proxyMeta = "socks5://%(user)s:%(pass)s@%(host)s:%(port)s" % {
                        "host": proxyHost,
                        "port": proxyPort,
                        "user": proxyU,
                        "pass": proxyP,
                    }
                myproxies = {
                    "http": proxyMeta,
                    "https": proxyMeta
                }
                return myproxies


            else:
                print("http")
                if proxyU == "":
                    proxyMeta = "http://%(host)s:%(port)s" % {
                        "host": proxyHost,
                        "port": proxyPort,
                    }
                else:
                    proxyMeta = "http://%(user)s:%(pass)s@%(host)s:%(port)s" % {
                        "host": proxyHost,
                        "port": proxyPort,
                        "user": proxyU,
                        "pass": proxyP,
                    }
                myproxies = {
                    "http": proxyMeta,
                    "https": proxyMeta
                }
                return myproxies




if __name__ == '__main__':
    mySub = autoClass()
    resp = mySub.getEmailOpt('chen13418886167@163.com', 'PGDXTENLNDIZTBQW', 'fin')
    print(resp)





