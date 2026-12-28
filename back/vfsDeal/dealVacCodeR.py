import time

from dealApi import dealApi
dealApi = dealApi()
from getTokenClass import getTokenClass
getTokenClass = getTokenClass()
import json
from porxClass import porxClass
porxClass = porxClass()
import random
from openpyxl import load_workbook
secondUrlDict = {
    'aut': "https://lift-apicn.vfsglobal.com/master/subvisacategory/aut/chn/ASSZA/VTC/zh-CN",
    'che': "https://lift-apicn.vfsglobal.com/master/subvisacategory/che/chn/SWBI/C/zh-CN"

}


arrimpersonate = ['edge99', "edge101", "chrome99", "chrome100", "chrome101", "chrome104", "chrome107", "chrome110",
                  "chrome116", "chrome119", "chrome120", "safari15_3", "chrome99_android", "safari15_5", "safari17_0",
                  "safari17_2_ios", 'chrome123', 'chrome124']
clientsourceList = [
    "C0ltaaY5tZSb+k/gD143+Yl1cJgMEq7fwQHGArx05pphSeXXoZhNB2RlOB9q+kMpC///Vzp2xveOQFXydT9+5nWR6jszTBk3vsUWGhIgxNbZLP1EbZn4en54XlHGAWeIE6TITnWTVrw1ld5Ulq1JW6iIxEr0AuC6373Z1rhwRf9478pmUZGG8dSDMS1HrsowuRUFYsWlrnDJZJQFmatKjV4NyUyQ2AYgil2linqtbN3emL5RhavjIi8sx9I4OBdx/T3Aj1t5YAnHh1ApSkdCoc4/C2C0Pc0AKqfUNfV08KCOBrgYeZZUEZu60HGjuSRYzq1cP9DAlwR1G+zjS3MbKg==",

]

languageList = ['en', 'zh']
proxArr = [0, 1, 2, 3, 4]

random_number = random.choice(proxArr)
if random_number == 0:
    pox = porxClass.getProxRequest9(None)
elif random_number == 1:
    pox = porxClass.getProxRequest4(None)
elif random_number == 2:
    pox = porxClass.getProxRequest6(None)
elif random_number == 3:
    pox = porxClass.getProxRequest7(None)
else:
    pox = porxClass.getProxRequest5(None)
random_number = random.randint(0, len(clientsourceList) - 1)
clientsource = clientsourceList[random_number]
random_number = random.randint(0, len(arrimpersonate) - 1)
impersonateStr = arrimpersonate[random_number]
language = languageList[1]
listChineseCenter = [
    '深圳', '广州',
    '昆明', '上海', '北京',
    '长沙', '成都', '重庆',
     '福州', '杭州',
    '济南', '南京', '沈阳',
     '武汉', '西安'
]
typeList = ['旅游', '商务', '探亲', '文化']
# listChineseCenter = ['Shenzhen', 'Guangzhou', 'Kunming', 'Shanghai', 'Beijing', 'Changsha', 'Chengdu', 'Chongqing', 'Fuzhou', 'Hangzhou', 'Jinan', 'Nanjing', 'Shenyang', 'Wuhan', 'Xian']

# typeList = ['TOURISM', 'BUSINESS', 'FAMILY', 'CULTURAL']

# typeList = ['Standard', 'VIP']
# dicLIneType = {
#     'Standard': 'D',
#     'VIP': 'E'
# }
vaccat = load_workbook(filename='vaccat.xlsx')
vaccats = vaccat['Sheet1']
# 通过工作表名称选择工作表


countryCode = 'nor'






# ret, resp = getTokenClass.getToken(countryCode, None, 'chen13418886334@163.com')
#
#
# print('resp', resp)
# text_data = json.loads(resp['data']['response']['text'])
# acc = text_data['accessToken']
# cok = resp['data']['response']['cookies']
# vaccats['K2'] = acc
# vaccats['L2'] = cok
# vaccat.save('vaccat.xlsx')
# acc = vaccats['K2'].value
# cok = vaccats['L2'].value
from  thirdParty import thirdParty
thirdParty = thirdParty()
resp = thirdParty.getOneTokenRecord('挪威', None, '占用')

print(resp)
if resp['total'] > 0:
    token = random.choice(resp['rows'])
    logUser = token['account']
    acc = token['token']
    cok = token['cockies']
    mobilePhone = token['center']
    password = token['password']
    tokenTime = token['sendTime']
#
# #
# resp = dealApi.getFirstVacType(acc, countryCode, pox, impersonateStr, cok, clientsource)
# print(resp.text)
# firstList = json.loads(resp.text)
# for g in range(1, 16):
#     lineA = 'A' + str(g)
#     exCenter = vaccats[lineA].value
#     if exCenter is not None and exCenter != '':
#         for centerDict in firstList:
#             if exCenter in centerDict['centerName']:
#                 if '长期' not in centerDict['centerName']:
#                     lineB = 'B' + str(g)
#                     lineC = 'C' + str(g)
#                     vaccats[lineB] = centerDict['missionCode']
#                     vaccats[lineC] = centerDict['isoCode']
#
#
#
#
#     else:
#         break
#
# vaccat.save('vaccat.xlsx')
# time.sleep(1)
dicLIneType = {
    '旅游': 'D',
    '商务': 'E',
    '探亲': 'F',
    '文化': 'G',
}
# dicLIneType = {
#     'TOURISM': 'D',
#     'BUSINESS': 'E',
#     'FAMILY': 'F',
#     'CULTURAL': 'G',
# }

for g in range(1, 16):
    time.sleep(3)
    lineD = 'D' + str(g)
    trVisa = vaccats[lineD].value

    if trVisa is None or trVisa == '':
        lineB = 'B' + str(g)
        lineC = 'C' + str(g)
        countryCode = vaccats[lineB].value
        vacCode = vaccats[lineC].value
        try:
            resp = dealApi.getsecondVacType(acc, countryCode, pox, impersonateStr, cok, clientsource, vacCode)
            print(resp.text)
            secList = json.loads(resp.text)
            for ty in typeList:
                for sec in secList:
                    if ty in sec['name']:
                        lineNum = dicLIneType[ty] + str(g)
                        vaccats[lineNum] = sec['code']

        except BaseException as e:
            print(e)
            random_number = random.choice(proxArr)
            if random_number == 0:
                pox = porxClass.getProxRequest9(None)
            elif random_number == 1:
                pox = porxClass.getProxRequest4(None)
            elif random_number == 2:
                pox = porxClass.getProxRequest6(None)
            elif random_number == 3:
                pox = porxClass.getProxRequest7(None)
            else:
                pox = porxClass.getProxRequest5(None)
            random_number = random.randint(0, len(clientsourceList) - 1)
            clientsource = clientsourceList[random_number]
            random_number = random.randint(0, len(arrimpersonate) - 1)
            impersonateStr = arrimpersonate[random_number]



    else:
        continue

vaccat.save('vaccat.xlsx')