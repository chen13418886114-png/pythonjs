from curl_cffi import requests
import json


from Crypto.Cipher import AES
from Crypto.Util.Padding import pad, unpad
from datetime import datetime, timedelta

import time
import binascii
class porxClass:



    def getProxRequest(self, finStrPorx):
        print('品赞')
        server = ''
        if finStrPorx is not None:
            server = finStrPorx
        else:
            url = 'https://service.ipzan.com/core-extract?num=1&no=20240828647417314587&minute=5&repeat=1&pool=quality&mode=auth&secret=als8qerohb8qkm'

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
                url = 'https://service.ipzan.com/core-extract?num=1&no=20240828647417314587&minute=3&repeat=1&pool=quality&mode=auth&secret=als8qerohb8qkm'

                response = requests.get(url)
                server = response.text

        print(server)
        listIp = server.split(' ')
        proxyHost = listIp[0].split(':')[0]
        proxyPort = listIp[0].split(':')[1]
        # 账号密码验证

        proxyMeta = f"http://{listIp[1]}:{listIp[2]}@%(host)s:%(port)s" % {
           "host": proxyHost,
           "port": proxyPort,
        }

        proxies = {
            "http": proxyMeta,
            "https": proxyMeta
        }





        return listIp, proxies



    def getProxRequest7(self, finStrPorx):
        print('品赞30')
        server = ''
        if finStrPorx is not None:
            server = finStrPorx
        else:

            url = 'https://service.ipzan.com/core-extract?num=1&no=20250828994874764916&minute=30&repeat=1&pool=quality&secret=v1vo3rkgfeta79'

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

                signstr = f'Visa1288@:v1vo3rkgfeta79:{timestamp}'
                print(signstr)
                # 要加密的数据（需要先编码为字节串）
                data = signstr.encode('utf-8')

                # 使用PKCS#7填充数据
                padded_data = pad(data, AES.block_size)

                # 创建AES对象（使用ECB模式）
                cipher = AES.new(b'e9agj4if5f3btt2n', AES.MODE_ECB)

                # 加密数据
                encrypted = cipher.encrypt(padded_data)

                # 将加密后的字节串转换为十六进制字符串
                encrypted_hex = binascii.hexlify(encrypted).decode('ascii')
                url = f'https://service.ipzan.com/whiteList-add?no=20250828994874764916&sign={encrypted_hex}&ip={ip_address}&replace=1'
                resp = requests.get(url)
                print(resp.text)
                url = 'https://service.ipzan.com/core-extract?num=1&no=20250828994874764916&minute=30&repeat=1&pool=quality&secret=v1vo3rkgfeta79'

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
        return server, proxies

    def getProxRequest6(self, finStrPorx):
        print('品赞10')
        server = ''
        if finStrPorx is not None:
            server = finStrPorx
        else:

            url = 'https://service.ipzan.com/core-extract?num=1&no=20250828994874764916&minute=10&repeat=1&pool=quality&secret=v1vo3rkgfeta79'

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

                signstr = f'Visa1288@:v1vo3rkgfeta79:{timestamp}'
                print(signstr)
                # 要加密的数据（需要先编码为字节串）
                data = signstr.encode('utf-8')

                # 使用PKCS#7填充数据
                padded_data = pad(data, AES.block_size)

                # 创建AES对象（使用ECB模式）
                cipher = AES.new(b'e9agj4if5f3btt2n', AES.MODE_ECB)

                # 加密数据
                encrypted = cipher.encrypt(padded_data)

                # 将加密后的字节串转换为十六进制字符串
                encrypted_hex = binascii.hexlify(encrypted).decode('ascii')
                url = f'https://service.ipzan.com/whiteList-add?no=20250828994874764916&sign={encrypted_hex}&ip={ip_address}&replace=1'
                resp = requests.get(url)
                print(resp.text)
                url = 'https://service.ipzan.com/core-extract?num=1&no=20250828994874764916&minute=10&repeat=1&pool=quality&secret=v1vo3rkgfeta79'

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
        return server, proxies



    def getProxRequest002(self,  service):
        print('小象')

        if service is None:
            url = 'https://api.xiaoxiangdaili.com/ip/get?appKey=1272868818636918784&appSecret=gRnV7gaf&cnt=&wt=text'
            resp = requests.get(url)
            print(resp.text)

            if '应用剩余量不足' in resp.text:
                return '应用剩余量不足', '应用剩余量不足'
            service = resp.text




        proxyMeta = "http://%(user)s:%(pass)s@%(proxy)s" % {
            "proxy": service,
            "user": '1272868818636918784',
            "pass": 'gRnV7gaf',
        }
        proxies = {
            'http': proxyMeta,
            'https': proxyMeta,
        }
        listIp = []
        listIp.append(service)
        listIp.append('1272868818636918784')
        listIp.append('gRnV7gaf')

        return listIp, proxies
    def release(self, ip_port):
        print('小象')
        url = f'https://api.xiaoxiangdaili.com/ip/release?appKey=1272868818636918784&appSecret=gRnV7gaf&proxy={ip_port}'
        resp = requests.get(url).json()
        print(resp)
        if resp['code'] == 200:
            return True
        else:
            return False
    def getLocatation(self):
        print('小象')
        url = f'https://api.xiaoxiangdaili.com/ip/lockedList?appKey=1272868818636918784&appSecret=gRnV7gaf'
        resp = requests.get(url).json()
        print(resp)
        if resp['code'] == 200:
            return resp['data'][0]['proxy']

        else:
            return None
    def get_qing_cheng_15min(self, finStrPorx):
        print('青橙')
        server = ''
        if finStrPorx is not None:
            server = finStrPorx
        else:


            # 5分钟
            # url = "https://share.proxy.qg.net/get?key=HZRQJ84I&pool=1"
            # 3分钟

            # url = "https://overseas.proxy.qg.net/get?key=QVSFXDNT&num=1&area=&isp=&format=txt&seq=&distinct=false"

            # 15分钟

            url = 'https://share.proxy.qg.net/get?key=S5K0LNTW&num=1&area=&isp=0&format=txt&seq=\r\n&distinct=false'

            response = requests.get(url)

            # 解析JSON
            # parsed_data = json.loads(response.text)
            #
            # # 获取server的值
            # server = parsed_data['data'][0]['server']
            server = response.text

        print(server)
        # 15
        proxyUrl = "http://%(user)s:%(password)s@%(server)s" % {
            "user": 'S5K0LNTW',
            "password": 'D7EBC5682C35',
            "server": server,
        }
        # 3
        # proxyUrl = "http://%(user)s:%(password)s@%(server)s" % {
        #     "user": 'QVSFXDNT',
        #     "password": '7F27AE0568AC',
        #     "server": server,
        # }
        proxies = {
            "http": proxyUrl,
            "https": proxyUrl,
        }
        return  server, proxies
    def getProxRequest25(self, finStrPorx):
        print('闪臣30')
        server = ''
        if finStrPorx is not None:
            server = finStrPorx
        else:
            url = 'https://sch.shanchendaili.com/api.html?action=get_ip&key=HUc35608613418886114YgEf&time=30&count=1&type=text&textSep=1&only=1'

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
        return server, proxies

    def getProxRequest24(self):
        print('闪臣10')
        server = ''

        url = 'https://sch.shanchendaili.com/api.html?action=get_ip&key=HUc35608613418886114YgEf&time=10&count=1&type=text&textSep=1&only=1'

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
        return server, proxies

    def getProxRequest10(self, finStrPorx):
        print('星空')
        server = ''
        if finStrPorx is not None:
            server = finStrPorx
        else:
            url = 'http://api2.xkdaili.com/tools/XApi.ashx?apikey=XKE4F79A99F74E4D8F43&qty=1&format=txt&split=0&sign=8847d099815432e8595ee97baab3a286&time=3'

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

    def getProxRequest33(self, finStrPorx):
        print('比邻')
        server = ''
        if finStrPorx is not None:
            server = finStrPorx
        else:
            url = 'http://api.bilinip.com/GetIPL.aspx?act=get&uid=15186&vkey=c55a8d6a-9d0d-11ef-b875-00163e2b53de&id=&num=1&time=300&plat=1&re=0&type=17&so=1&spl=1&addr=&cuse=1&db=1'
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
                url = 'http://api.bilinip.com/GetIPL.aspx?act=get&uid=15186&vkey=c55a8d6a-9d0d-11ef-b875-00163e2b53de&id=&num=1&time=300&plat=1&re=0&type=17&so=1&spl=1&addr=&cuse=1&db=1'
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




    def getProxRequest41(self, finStrPorx):
        print('waiwang')


        proxyip = "http://chen111_custom_zone_HK_sid_18989429_time_55:Visa1288@as.ipwo.net:7878"

        proxies = {
            'http': proxyip,
        }
        listIp = []
        listIp.append('as.ipwo.net:7878')
        listIp.append('chen111_custom_zone_HK_sid_18989429_time_55')
        listIp.append('Visa1288')


        return listIp, proxies

    def getProxRequest43(self, finStrPorx):
        print('waiwang')


        url = "https://www.ipwo.net/api/proxy/get_proxy_ip?num=1&regions=GLOBAL&protocol=http&return_type=txt&lb=6&sb="
        resp = requests.get(url)
        proxy = "http://%(ip)s:%(port)s" % {
            "ip": resp.text.split(':')[0],
            "port": resp.text.split(':')[1],
        }
        proxies = {

            "http": proxy,
            "https": proxy,
        }


        return resp.text, proxies

    def getProxRequest42(self, user, pp, ipp, portp):
        print('waiwang')


        proxyip = f"http://{ipp}:{portp}@{user}:{pp}"

        proxies = {
            'http': proxyip,
        }

        return proxies





if __name__ == '__main__':
    mySub = porxClass()
    server, proxies = mySub.get_qing_cheng_15min(None)
    print(server, proxies)
    # resp = mySub.getEmailOpt('chen13418886167@163.com', 'PGDXTENLNDIZTBQW', 'fin')
    # print(resp)





