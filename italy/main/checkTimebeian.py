from datetime import datetime, timedelta


class checkTime:
    def getVacArr(self):
        visaDictArr = {
            '广州巴西旅游': ['chn', 'bra', 'CAN', 'SHTMVTV'],
            '北京巴西旅游': ['chn', 'bra', 'PEK', 'SHTMVTV'],
            '上海巴西旅游': ['chn', 'bra', 'PVG', 'SHTMVTV'],
            '成都巴西旅游': ['chn', 'bra', 'CDU', 'SHTMVTV'],
            '爱丁堡特匈牙利旅游': ['gbr', 'hun', 'HUN-EDI', 'TA'],
            '曼彻斯特匈牙利旅游': ['gbr', 'hun', 'NCM', 'TA'],
            '伦敦匈牙利旅游': ['gbr', 'hun', 'HUN-LON', 'TA'],
                        # -------------------塞浦路斯-----------------------------
            '纽约葡萄牙旅游': ['usa', 'prt', 'PONY', 'SVC'],
            # -------------------塞浦路斯-----------------------------
            '尼科西亚匈牙利旅游': ['cyp', 'hun', 'NICO', 'TA'],
            # -------------------德国开始-----------------------------
            '深圳德国': ['chn', 'deu', 'GRZS', 'SV'],
            '广州德国': ['chn', 'deu', 'GRGZ', 'SV'],
            '福州德国': ['chn', 'deu', 'GR FZ', 'SV'],
            '北京德国': ['chn', 'deu', 'PEK', 'SV'],
            '上海德国': ['chn', 'deu', 'GRSG', 'BUSTRA'],
            '武汉德国': ['chn', 'deu', 'GR WH', 'SV'],
            '沈阳德国': ['chn', 'deu', 'GR SH', 'SV'],
            '重庆德国': ['chn', 'deu', 'GR CH', 'SV'],
            '成都德国': ['chn', 'deu', 'GR CG', 'SV'],
            '南京德国': ['chn', 'deu', 'GR NN', 'WSTM'],
            '昆明德国': ['chn', 'deu', 'GR KN', 'SV'],
            '济南德国': ['chn', 'deu', 'GR JN', 'SV'],
            '西安德国': ['chn', 'deu', 'GRXN', 'SV'],
            '长沙德国': ['chn', 'deu', 'GR CS', 'SV'],
            '杭州德国': ['chn', 'deu', 'GR HZ', 'WSTM'],
            '北京德国研究': ['chn', 'deu', 'PEK', 'RS'],
            # -------------------德国结束-----------------------------
            # -------------------意大利开始-----------------------------

            '深圳意大利': ['chn', 'ita', 'SHN', 'Schengen'],
            '广州意大利': ['chn', 'ita', 'GGH', 'Schengen'],
            '昆明意大利': ['chn', 'ita', 'KMG', 'Standard Kunming'],
            'VIP昆明意大利': ['chn', 'ita', 'KMG', 'VIP Kunming'],
            '西安意大利': ['chn', 'ita', 'XIAN', 'XA Italy Standard'],
            'VIP西安意大利': ['chn', 'ita', 'XIAN', 'XA Italy VIP'],
            '北京意大利': ['chn', 'ita', 'BJII', 'BJ Italy Standard'],
            'VIP北京意大利': ['chn', 'ita', 'BJII', 'VIPBEI'],
            '长沙意大利': ['chn', 'ita', 'CGA', 'Schengen'],
            '成都意大利': ['chn', 'ita', 'CDVIP', 'CD1'],
            'VIP成都意大利': ['chn', 'ita', 'CDVIP', 'CD2'],
            '重庆意大利': ['chn', 'ita', 'Cho', 'STANDARD CHONGQING'],
            'VIP重庆意大利': ['chn', 'ita', 'Cho', 'CHONGQING APPOINTMENTS'],
            '福州意大利': ['chn', 'ita', 'FZH', 'Schengen'],
            '武汉意大利': ['chn', 'ita', 'WUH', 'WH Italy Standard'],
            'VIP武汉意大利': ['chn', 'ita', 'WUH', 'WH Italy VIP'],
            '济南意大利': ['chn', 'ita', 'JNN', 'JN Italy Standard'],
            'VIP济南意大利': ['chn', 'ita', 'JNN', 'JN Italy VIP'],
            '沈阳意大利': ['chn', 'ita', 'SYA', 'SY Italy Standard'],
            'VIP沈阳意大利': ['chn', 'ita', 'SYA', 'SY Italy VIP'],
            '上海意大利旅游': ['chn', 'ita', 'SHI', 'SSFTTS'],
            'VIP上海意大利旅游': ['chn', 'ita', 'SHI', 'SSFTM'],
            '上海意大利商务': ['chn', 'ita', 'SHI', 'SSVFFS'],
            'VIP上海意大利商务': ['chn', 'ita', 'SHI', 'SSFTVIP'],
            '上海意大利探亲': ['chn', 'ita', 'SHI', 'SSFTME'],
            'VIP上海意大利探亲': ['chn', 'ita', 'SHI', 'SSVFFVIP'],
            '杭州意大利旅游': ['chn', 'ita', 'ITA-CHHNG', 'HFTTSS'],
            'VIP杭州意大利旅游': ['chn', 'ita', 'ITA-CHHNG', 'HFTMEE'],
            '杭州意大利商务': ['chn', 'ita', 'ITA-CHHNG', 'HVFFS'],
            'VIP杭州意大利商务': ['chn', 'ita', 'ITA-CHHNG', 'HFTTVIP'],
            '杭州意大利探亲': ['chn', 'ita', 'ITA-CHHNG', 'HFTVIP'],
            'VIP杭州意大利探亲': ['chn', 'ita', 'ITA-CHHNG', 'HVFFVIP'],
            '南京意大利旅游': ['chn', 'ita', 'IVAC', 'NSFTT'],
            'VIP南京意大利旅游': ['chn', 'ita', 'IVAC', 'VIPFTT'],
            '南京意大利商务': ['chn', 'ita', 'IVAC', 'NSFTM'],
            'VIP南京意大利商务': ['chn', 'ita', 'IVAC', 'VIPFT'],
            '南京意大利探亲': ['chn', 'ita', 'IVAC', 'NSVFF'],
            'VIP南京意大利探亲': ['chn', 'ita', 'IVAC', 'VIPVFF'],
            # -------------------意大利结束-----------------------------


        }
        return visaDictArr

    def get_my_phone(self):
        phone_numbers = [
            "19166329116",
            "13418886114",
            "15712056114",
            "15710796114",
            "15718476114",
            "13622382094",
            "15710782094",
            "13145839706",
            "15710842094",
            "15712062094",
            # "13413736287",
            "15807689116",
            "15347640426",
            "13413739436",
            "18924638348"
        ]
        return phone_numbers

    def getCountryDict(self):

        dictCount = {

            '意大利': 'ita',
            '德国': 'deu',

            '瑞士': 'che',
            '丹麦': 'dnk',
            '捷克': 'cze',
            '奥地利': 'aut',
            '葡萄牙': 'prt',
            '挪威': 'nor',
            '匈牙利': 'hun',
            '冰岛': 'isl',
            '芬兰': 'fin',
            '比利时': 'bel',
            '克罗地亚': 'hrv',
            '瑞典': 'swe'
        }
        return dictCount

    def getYekeList(self):
        yekeList = ['16594767124']
        return yekeList

    def getNeedEmailArr(self):
        needEmailArr = ['deu', 'ita', 'che', 'dnk', 'deu', 'aut', 'prt', 'fin', 'hun', 'nor', 'swe', 'isl']
        return needEmailArr

    def getLanguageDetailList(self):
        languageDetailList = {
            'en': 'en-US',
            'zh': 'zh-CN'

        }
        return languageDetailList

    def getArrimpersonate(self):
        arrimpersonate = [
            "chrome",
            "edge",
            "safari",
            "safari_ios",
            "chrome_android",
            "firefox",
            # "tor"
        ]

        return arrimpersonate

    def getClientsourceList(self):
        clientsourceList = [
            # 办公室电脑
            "C0ltaaY5tZSb+k/gD143+Yl1cJgMEq7fwQHGArx05pphSeXXoZhNB2RlOB9q+kMpC///Vzp2xveOQFXydT9+5nWR6jszTBk3vsUWGhIgxNbZLP1EbZn4en54XlHGAWeIE6TITnWTVrw1ld5Ulq1JW6iIxEr0AuC6373Z1rhwRf9478pmUZGG8dSDMS1HrsowuRUFYsWlrnDJZJQFmatKjV4NyUyQ2AYgil2linqtbN3emL5RhavjIi8sx9I4OBdx/T3Aj1t5YAnHh1ApSkdCoc4/C2C0Pc0AKqfUNfV08KCOBrgYeZZUEZu60HGjuSRYzq1cP9DAlwR1G+zjS3MbKg==",
            # 家里笔记本1
            "t8dnIIKw1JYZkUvLzznMjnfoNK9rwdqoRPiL21ZkMM+8pz9UVC70Hxb6pLjKNGAM3lN1ODGv6QE8qtJhJXQclvHs7Lll0w9odgVDD9/N2cjUW6dQ1ojYT6+fmtsh3DLoVvKtW0nQvruxQO6fD3rJ0BJ4aV1h7K7du2+T0yJzqq2APD1wYZ/l/fWzFxI8mJo8nIYxAu9I0xjgcraGqBqYG+0LkRhwhzR4eKtoJtQ/Fad6JEUgcInXNXWKUHhzgZxrwP/GWODM9nlfpzLTV8s2qe3Qznz23MF4PWaXhDQsMbC7hFwOPX9lFH8AH6Vc3vU59tDzlxWosxB91pIHNwax6w==",
            # # 陈文娴
            'oqINXUSsFBJh08G+KiESDBqxCyIe4BNNVwXxuHqOABGzbh9REpUraRrI+nC89YdcxR9qwI60FSaPShULsY7Vdhn+W0mbROyjt7o5qJUKRx8Hfos8o0AyudgZM7j2jw6iL617orHiYaI4QsjK6gHKME9cHRBBBD2KmT0ksXvb/qmWwEAze7Ch/vbfrlCEmunNCB1vNGlCLTi3DUrZO8TOMkNCg8XT93AJkP/NeAyi2c1kt9ecVyUhe8yT7xXuvOFW9EukD2P9vdX0IbxlS+l3M7cN/s2rG0hyt9jpfloj1w2ZpHjstil51xkJMaiDa42RwPkT1kJCU0SvH15F8cCG+g==',
            # 陈瑞凤
            'aBlU3z69Dl0jvmazkQwO6zYE64UC21ODbG5BeiKd0sR/2FEBs4GVyEepE9Aq7lyaj4B4/ZCkjcfZrb9s1JIUmKe7GKx7xuhwwJS1WYbYNrFV2OG/j40rM1T9O+MCByGDQ55Iee3TlW1sG4vypEo5dzNdXbatgKQG7PQEsl0eJ3AN7DoNx684LRJ0WkZYrrVBkCC4DFhd2D5dZ7CBddZfUi/9ylje0h2BfLL+fhiktN90VLvj7N1aagknHtBt7Z8YTAewigXd6lqgvNhwfsweGquUt4PmdEz5k2Wi5nAOtQJ3EvJOUz9T7rmGDhkELT4TAg3yrIS67s1JY7Db7DMJEA==',
            # 家里电脑的虚拟电脑
            'ME3XOt+8BwcsZzJqF+1QfIeE/0wLSeg/44Tu1siNciRXQpOzf2I6DEmrW+4P61gc7odYtzxA+R4Hh9haPIDkw86Ro4DIBjhfqEcUhjrkSWuPOS4W1Usg5T/FWHmCgg1RoqWHlyBnyKOIc30KrwhvDA2HtWngCjjJPwcJ07GbuTtCoXiNrptc+sdhsMhZ05jDHAC0ewF+O3QYeC6ux5Hno+OhYYa9PHK1hnLMfWv+e//Cij/Zn5bCMuvC9ECA2Qq7PTQAxtRyFbLw3EieTxJOywD7eHpph4JRVNoKyCrfYMcGUofXUJofYOea6aeDowwl8DGtFsLqYRLFtfb8jng1jw==',
            # 家里电脑的虚拟苹果
            'pjoyFykqiZaeVSHo/cDlza+OMq0ke05zxFBbVsR9AQFyRuwpFvOyy8IY3f0Ch9YmYgQAVqfvwG9fs1dFlyQYBiWBCE6UpyYJC1bJUp1KA4pv+qN5bjDnNEphjRZYV9vih6lmZvo8m11cretx+BM9msEp9nUgZ96a4WxcrqL5hv8rtK2xXV5Rx1D6ZSBXAzJbFNzIwrqTef0QS6d/e2xe3/zbfhKm1bxQx4Te7IIOaGhJA2W9WG6MjUBPGUYGQRMc2N6mX+ROrioY8jELjL+FKWr+2fegSAsqEtVRGvVcczow4eAf+pW4JUb1HSfg1D6Jj+h7PGEt04T1hysrC5SHOA==',

            # 办公室虚拟
            'kDSA94HxF7lzyx67K7SXdeDwVqHinWKpaieI5QYGrYxRBq8uWVyV4m/LMZfrUaN52IK+z8PsUKtyuAop9cd/cJ790k64MWih90HBmy0jxXeFEVKZQJvZIN0tqFzc18H/QJYLNGbhZi4Lmx6pDSPAsqekor4RLkrhvb0NAT67axT9kqpr3rQ+Irj8kA49Jj1jeh7FxGbEJpURDgKfMyfJ9W6xw4NGgfAxKComlKifWXUfA3t5lonidXH9665UfmCypPQNgv/sFsXaP2MdGQILhvO6+OTcbdDHg3zKuZXuxc6LBS7wVrU8j8VeFFEams93YsZVS9gTZ64u7EYL+1/XQQ==',
            # 115
            'ErIlbraS1aog5vIxEFXd4YcDYxkHlXaARZiCSL3+889grCuX3oHtqXUUsg61aC6aUoJPXq7jGJ8ib1A+KPjlwSONfvMJShgK47SeCmzhiaaQ9SSMaLeEgI4sBm6FuTn7RDkVuNxQGJn8+ocHgKt45Szh9vwRs18ZWWL+Rc6ixxtJKTcizE62VqoOg1V0Y7n7UggFbSHDHXQstwVFdDxjGPGjbTwPM24XNj7vjxc++LhvgQiFemzwdzbGbFn1r7pxJu6L/XPJYCKFvqKJ4eTrawbDSA0yFzEFCT7umREbkTXMmCzcQUzm0ZTuKaqi7fF/YSTmnMJdS+4UjG4VvyPcrw==',
            # 办公室虚拟苹果
            'NzN9OfT9wxCOy+LQn191+/pOqoSwa9PqOGH7XD+8L4fhU1JYsNQbM4gs5Vi/Ao9vrzEOI58FdCZjWfRAuN3jGWuf7kIh0OzJHaHhFr0JqkLHdNQbYzabkF7mtuEoCf1MZBft90W+vYu7W+j9KVOAZgJ4GweoIc4sEfvJgzC4Cd459Qx1GzXHzTpWnouUcd+5+mFq4Cma1UkCIufjKMoceCQQvBuuwIF+0unbM+WeBx5wDVPvirXhvpBVUnTx37FvA/f51HhsluJDSIyTE03E9pucHFVSy+aXZ+L0uz4bQxDApwb1meud7pzwzt4It8ETReC2wcTRqYUC29CBr0DDlg==',
            # 办公室虚拟安卓
            'ed/NFweVsJWZ7mbBTw30t8gcx0yXSWPge86hR4oyukU9eRR1zG0qY4XWFARnDZFl1vVqnz7rIsKQGQJVTcVxzKepEppfBYOlc+kmzgvZPH1ato6W8d9kohSeQoRlWe7YTppteEyU7Pgl57aFqjqHR0jcZv2diyhx6TPLbPoKxNoyRMC+AtofEI9x7mmd+zleAD7+dkZXc31wSUsXg0MRf4W5NqHtYegin7u5mjR73naZtE7700FnjqtFD0Hv9nGrtgRdKMX2EB6RSJW1PY55LBrffO0kSM0ThDMYiJbQniTTxLDH3UgMTDk2tdAzXoW0VbxZ4oMbe4YWP1qyGDAiuQ==',
            # 家里linux
            'cOF68juDBSLAE7SuRIDiGJGdJMnNenSFp9icInJC87ZxyV5uDCPMYdCHnGgaPupflEdWZ+rKtfVSg8vdkuz7SiK8/XKE8zXIRRww6KAeXgjPNA60Fap56EpzN6W2w7hx/cOnZCl2jkPPGLYVFjNztOuPzmIP1Ske2OTBpu8gIUEJfX2nE9zLh6qhkOnYNsV+cV6sH4A8tnfs9NLafypjdEa/ZL82zw1JM8qGAPdZMN1gQgkBxV9bH+k32D9Fo+/EyAHKB1lO326VCVe37JjsCdLsxp6ymZZt/Urz4alQfPWhh6vY2vLrEvUr4XD1p0OlVbfpysYtEkFOrhVOU+u6HA==',

        ]
        return clientsourceList

    def checkTime(self):
        now = datetime.now()
        date_str = now.strftime('%Y-%m-%d')

        target = date_str + ' 08:00:00'
        one = datetime.strptime(target, '%Y-%m-%d %H:%M:%S')
        target = date_str + ' 22:30:00'
        two = datetime.strptime(target, '%Y-%m-%d %H:%M:%S')

        if two > now > one:
            return True
        else:
            return False

    def getAccType(self):
        return 1

    def getAsdKey(self):
        return 'ku47gy7'
