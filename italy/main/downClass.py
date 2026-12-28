import base64
class downClass:

    def image_to_base64(sellf, file_path):
        with open(file_path, "rb") as image_file:
            # 读取图片二进制数据
            image_data = image_file.read()
            # 转换为Base64编码的字节串
            base64_bytes = base64.b64encode(image_data)
            # 转换为字符串（去掉前缀 b''）
            base64_string = base64_bytes.decode("utf-8")
            return base64_string

    # 示例用法

    def clean_base64_string(sellf, base64_string):
        # 去除可能的数据URI前缀
        if "," in base64_string:
            base64_string = base64_string.split(",")[1]
        return base64_string

    # 修改后的函数
    def base64_to_pdf(self, base64_string, output_filename):
        try:
            base64_string = self.clean_base64_string(base64_string)
            pdf_bytes = base64.b64decode(base64_string)

            with open(output_filename, 'wb') as pdf_file:
                pdf_file.write(pdf_bytes)

            print(f"PDF文件已成功保存为: {output_filename}")
        except Exception as e:
            print(f"转换过程中出现错误: {str(e)}")




if __name__ == '__main__':

    downClass = downClass()
    base64_string = downClass.image_to_base64("3.jpg")
    print(base64_string)









    import time

    # from dealApi import dealApi
    #
    # dealApi = dealApi()
    # from getTokenClass import getTokenClass
    #
    # getTokenClass = getTokenClass()
    #
    # from porxClass import porxClass
    #
    # porxClass = porxClass()
    # import random
    # from openpyxl import load_workbook
    #
    #
    # downClass = downClass()
    #
    # secondUrlDict = {
    #     'aut': "https://lift-apicn.vfsglobal.com/master/subvisacategory/aut/chn/ASSZA/VTC/zh-CN",
    #     'che': "https://lift-apicn.vfsglobal.com/master/subvisacategory/che/chn/SWBI/C/zh-CN"
    #
    # }
    #
    # arrimpersonate = ['edge99', "edge101", "chrome99", "chrome100", "chrome101", "chrome104", "chrome107", "chrome110",
    #                   "chrome116", "chrome119", "chrome120", "safari15_3", "chrome99_android", "safari15_5",
    #                   "safari17_0",
    #                   "safari17_2_ios", 'chrome123', 'chrome124']
    # clientsourceList = [
    #     "WcKfkZZN2dGQohvGcdUOC8B6Q+4iENk3QSlOf7tMxImdLWGUS3fahM6DN/NYtv9ApjQQJ9BSIYrH1gO8m61kv0eK6AG62DsrI0zHJNQ4FBblPEiBNqFU3rTN/+5+LM9+sr97rnZrGGiQiE+R2AA7M8R4/cgt7gYaLXHmuN1STLw=",
    #     "XwIMGtOUpKFb1FjwXYhB1Oq5F6JbxOA+jXDpFBfqZoQ7ASVl/x2QA65qJLNWW+l1yhsnRpCITc+EOqPKn20XpfrNB6xSMYydFIjjkJa1S3CcoDhxYT8iugjdf/VYasWiJ+K1HGBU8xcnzJ5RqN9+4u3J0dDN/FfBrPzsxxa3f/8=",
    #     "R58Q6WxFfYaT+AmRJEwxFxYga3q+9EXjmlAxh/42l+1TN5di2QvvmyaGowvl7Dm/3iMOLIfprCGgmFHTVSwwxmvsi13JV1Fby+U7/VahuPgavkemp/HtS/1Ez8iHCQ4gFB+/YuQLNK/ICSWBstefgDrr3wCfDwvd2CJcX4tsB+g=",
    #     "IuHyEE6vGhQD6foAeqmQapBVXnr/yvyeDE8Wun17PxMB/TCupdEf9JXKYLh42pspvtFNsMzfHu5gC78ytreEXPdYpzfd9mY89gF1N598Kax+QI1vT1Ej98RzJYtQGCLwQglAeMtMbyraWW10kM/nlEAcnF+QLRbRZl3U58hcLv0=",
    #     "RZAVf7bPuTZ+Riu7MsEkrtE2IAm3Gjd183DKsnWicIjotriKI5ljZ1p64dEJ69BoSVvylH47nQje2T0+ZPvIfeLNXRXjIc3OZnQPEKKp263qJxngllMktpqNNuCW+3F7HM+272B/TzQyibTfM3UXaY+YFJQ7AvH4kycfQ/Nt2HI=",
    #     'WWHGe09QbI+1RBFMzyvtdRDDnYZTz/yupGJMQ97PDijbP5HcOfiQYpjV8rKUzZez63BuRbH33MUnhV5muB4hi7QovjpylJq2klju8CS3rdOXc78EFL9iE4KSjGYuPu+jCcNdZaMjVWTU0WN2omBbab6wyinhPrKqU3gBhDCjlHU='
    # ]
    # from thirdParty import thirdParty
    #
    # thirdParty = thirdParty()
    # languageList = ['en', 'zh']
    # proxArr = [0, 1, 2, 3, 4]
    #
    # random_number = random.choice(proxArr)
    # if random_number == 0:
    #     pox = porxClass.getProxRequest9(None)
    # elif random_number == 1:
    #     pox = porxClass.getProxRequest4(None)
    # elif random_number == 2:
    #     pox = porxClass.getProxRequest6(None)
    # elif random_number == 3:
    #     pox = porxClass.getProxRequest7(None)
    # else:
    #     pox = porxClass.getProxRequest5(None)
    # random_number = random.randint(0, len(clientsourceList) - 1)
    # clientsource = clientsourceList[random_number]
    # random_number = random.randint(0, len(arrimpersonate) - 1)
    # impersonateStr = arrimpersonate[random_number]
    # language = languageList[1]
    # from openpyxl import load_workbook
    # vaccat = load_workbook(filename='vaccat.xlsx')
    # vaccats = vaccat['Sheet1']
    # # 通过工作表名称选择工作表
    #
    # countryCode = 'aut'

    # ret, resp = getTokenClass.getToken(countryCode, None, 'chen13418886334@163.com')
    #
    #
    # print('resp', resp)
    # text_data = json.loads(resp['data']['response']['text'])
    # acc = text_data['accessToken']
    # cok = resp['data']['response']['cookies']
    # vaccats['K2'] = acc
    # vaccats['L2'] = cok
    # acc = vaccats['K2'].value
    # cok = vaccats['L2'].value
    #
    # resp = dealApi.downVisa('chen13418886225@163.com', acc, 'WHAU30123013503', countryCode, pox, impersonateStr, cok,
    #                         clientsource, language)
    #
    # print(resp.text)
    # base64_string = downClass.clean_base64_string(resp.text)
    #
    # downClass.base64_to_pdf(base64_string, 'you1.pdf')
    # pfdName = 'you.pdf'
    #
    # pickUrl = thirdParty.saveFile(pfdName)
    # print(pickUrl)
