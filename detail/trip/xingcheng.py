from openpyxl import load_workbook
import openpyxl
from datetime import datetime, timedelta
if __name__ == '__main__':
    wb = load_workbook(filename='trip.xlsx')
    ws = wb['Sheet1']  # 通过工作表名称选择工作表
    workbook = openpyxl.load_workbook('finnaltrip.xlsx')
    worksheet = workbook['Sheet1']

    workbook1 = openpyxl.load_workbook('media.xlsx')
    worksheet1 = workbook1['Sheet1']
    my_dict3 = {}
    count12 = 0
    while True:
        cellA = 'A' + str(count12 + 1)
        cella = worksheet1[cellA].value
        cellB = 'B' + str(count12+1)
        if cella is not None:
            my_dict3[cella] = worksheet1[cellB].value

            count12 = count12 + 1
        else:
            break

    count = 0

    my_dict1 = {}
    my_dict2 = {}
    firstMedia = ''
    lastMedia = ''

    count1 = 1
    while True:
        cellC = 'C' + str(count1+1)
        cellc = ws[cellC].value
        strc = str(cellc)
        cellD = 'D' + str(count1+1)
        if cellc is None:
            cellC1 = 'C' + str(count1)
            cellc1 = ws[cellC1].value


            strc1 = str(cellc1)
            lastMedia = strc1

            cellD1 = 'D' + str(count1)
            my_dict2[strc1] = ws[cellD1].value
            my_dict1.pop(strc1)
            break
        else:

            my_dict1[strc] = ws[cellD].value
            if count1 == 1:
                firstMedia = strc
            count1 = count1+1




    countNum = 0
    count = 1
    countDirt = len(my_dict1)
    countRemark = 0
    countRemark1 = 0
    while True:
        cellNo = 'A' + str(count+1)
        a2 = ws[cellNo].value
        if a2 is None:
            break
        str_num = str(a2)
        lst = str_num.split('-')
        str0 = lst[0].split('.')[0]
        # str1 = lst[0].split('.')[1]
        str1 = lst[1].split('.')[0]
        if int(str0) > 11:
            datestr = '2023.' + lst[0]

        else:
            datestr = '2024.' + lst[0]

        if int(str1) > 11:

            datestrend = '2023.' + lst[1]
        else:

            datestrend = '2024.' + lst[1]



        datestr2 = lst[0].split('.')[1]
        num1 = int(datestr2)
        datestr3 = lst[1].split('.')[1]
        num2 = int(datestr3)


        datestr1 = datestr.replace('.', '/')
        datestr2 = datestrend.replace('.', '/')

        date_object = datetime.strptime(datestr1, "%Y/%m/%d")
        date_object1 = datetime.strptime(datestr2, "%Y/%m/%d")

        day1 = date_object1-date_object


        num3 =day1.days +1




        my_dict = {
            "苏黎世": "Zurich苏黎世",
            "卢塞恩": "Lucerne卢塞恩",
            "日内瓦": "Geneva日内瓦",
            "马德里": "Madrid马德里",
            "香港": "Hongkong香港",
            "慕尼黑": "Munich慕尼黑",
            "米兰": "Milan米兰",
            "巴黎": "Paris巴黎",
            "法兰克福": "Frankfurt法兰克福",
            "罗马": "Rome罗马",
            "佛罗伦萨": "Florence佛罗伦萨",
            "尼斯": "Nice尼斯",
            "马赛": "Marseille马赛",
            "里昂": "Lyon里昂",
            "斯德哥尔摩": "Stockholm斯德哥尔摩",
            "安特卫普": "Antwerp安特卫普",
            "布鲁塞尔": "Brussels布鲁塞尔",
            "布拉格": "Prague布拉格",
            "华沙": "Warsaw华沙",
            "瓦伦西亚": "Valencia瓦伦西亚",
            "华伦西亚": "Valencia华伦西亚",
            "塞维利亚": "Seville塞维利亚",
            "柏林": "Berlin柏林",
            "汉诺威": "Hannover汉诺威",
            "威尼斯": "Venice威尼斯",
            "巴塞罗那": "Barcelona巴塞罗那",
            "广州": "Guangzhou广州",
            "上海": "Shanghai上海",
            "孔苏埃格拉": "Consuegra孔苏埃格拉",
            "科尔多瓦": "Cordoba科尔多瓦",
            "龙达": "Ronda龙达",
            "赫雷斯-德拉弗龙特拉": "Jerez de la Frontera赫雷斯-德拉弗龙特拉",
            "里斯本": "Lisbon里斯本",
            "波尔图": "Porto波尔图",
            "拉拉斯特里拉": "La Lastrilla拉拉斯特里拉",
            "伦敦": "London伦敦",
            "锡格蒂纳": "Sigtuna锡格蒂纳",
            "哥本哈根": "Copenhagen哥本哈根",
            "斯德哥摩尔": "Stockholm斯德哥摩尔",
            "奥斯陆": "Oslo奥斯陆",
            "赫尔辛基": "Helsinki赫尔辛基",
            "维罗纳": "Verona维罗纳",
            "比萨": "Pisa比萨",
            "普罗旺斯": "Provence普罗旺斯",

            "蒙特勒": "Montreux蒙特勒",
            "格林德瓦": "Grindelwald格林德瓦",
            "阿德尔博登": "Adelboden阿德尔博登",
            "深圳": "Shenzhen深圳",
            "维也纳": "Vienna维也纳",

            "施泰尔马克州": "Styria施泰尔马克州",
            "北京": "Beijing北京",
            "第戎": "Dijon第戎",
            "雅典": "Athina雅典",
            "圣托里尼": "Santorini圣托里尼",
            "米科诺斯岛": "Mykonos米科诺斯岛",
            "蒙贝利亚尔": "Montbeliard蒙贝利亚尔",
            "蒙彼利埃": "MontpeLlier蒙彼利埃",
            "巴塞尔": "Basel巴塞尔",
            "海德堡": "Heidelberg海德堡",
            "萨尔茨堡": "Salzburg萨尔茨堡",

            "科隆": "Cologne科隆",
            "纽伦堡": "Nuremberg纽伦堡",
            "斯图加特": "Stuttgart斯图加特",
            "欧登塞": "Odense欧登塞",
            "赫尔辛格": "Humlebæk赫尔辛格",
            "雷克雅未克": "Reykjavík雷克雅未克",
            "热那亚": "Genova热那亚",
            "米克诺斯岛": "Mykonos米克诺斯岛",
            "克里特岛": "Crete克里特岛",
            "米洛斯岛": "Milos米洛斯岛",
            "布加勒斯特": "Bucharest布加勒斯特",
            "格拉纳达": "Granada格拉纳达",
            "辛特拉": "Sintra辛特拉",
            "阿维尼翁": "Avignon阿维尼翁",
            "里伯": "Ribe里伯",
            "海宁": "Herning海宁",
            "奥尔堡": "Aalborg奥尔堡",
            "阿姆斯特丹": "Amsterdam阿姆斯特丹",
            "鹿特丹": "Rotterdam鹿特丹",
            "海牙": "Hague海牙",
            "罗腾堡": "Rothenburg罗腾堡",
            "奥格斯堡": "Augsburg奥格斯堡",

            "霍夫多普": "Hoofddorp霍夫多普",
            "乌德勒支": "Utrecht乌德勒支",
            "菲森": "Fussen菲森",
            "科英布拉": "Koimbla科英布拉",
            "五渔村": "Cinque Terre五渔村",
            "丽兹": "Lisse丽兹",
            "成都": "Chengdu成都",
            "萨拉戈萨": "Zaragoza萨拉戈萨",
            "塞哥维亚": "Segovia塞哥维亚",
            "托莱多": "Toledo托莱多",
            "布鲁日": "Bruges布鲁日",
            "根特": "Ghent根特",
            "鲁汶": "Leuven鲁汶",
            "布达佩斯": "Budapest布达佩斯",
            "汉堡": "Hamburg汉堡",
            "锡耶纳": "Siena锡耶纳",
            "卢森堡": "Luxembourg卢森堡",
            "因斯布鲁克": "Innsbruck因斯布鲁克",
            "菲格拉斯": "Figueres菲格拉斯",
            "滨海托萨": "Tossa De Mar滨海托萨",
            "勃艮第大区": "Burgundy勃艮第大区",
            "格拉茨": "Graz格拉茨",
            "卢布尔雅那": "Ljubljana卢布尔雅那",
            "曼彻斯特": "Manchester曼彻斯特",
            "梅尔克": "Melk梅尔克",
            "林茨": "Linz林茨",
            "哈尔施塔特": "Hallstatt哈尔施塔特",
            "捷克克鲁姆洛夫": "Cesky Krumlov捷克克鲁姆洛夫",
            "莱比锡": "Leipzig莱比锡",
            "阿尔萨斯": "Alsace阿尔萨斯",
            "勃艮第": "Burgundy勃艮第",
            "杜伦": "Durham杜伦",
            "奥伯斯特多夫": "oberstdorf奥伯斯特多夫",
            "乌得勒支": "Durham乌德勒支",
            "羊角村": "Giethoorn羊角村",
            "因特拉肯": "Utrecht因特拉肯"
        }



        cellB = 'B' + str(count+1)

        countRemark3 = 0

        for i in range(num3):



            if i == num3-1:
                if lst[1] != lastMedia:
                    continue

            date_object1 = date_object + timedelta(days=i)
            countNum = countNum + 1
            formatted_date = date_object1.strftime("%Y/%m/%d")


            str1 = str(2 + countNum)
            cleet123 = 'C' + str1


            worksheet[cleet123] = formatted_date


            cleet1 = 'D' + str1
            b2 = ws[cellB].value


            worksheet[cleet1] = my_dict[b2]
            if i == num3-1:
                if lastMedia == lst[1]:
                    str123 = my_dict2[lastMedia]
                    list1 = str(str123).split('-')
                    str1234 = my_dict[list1[0]] + '->' + my_dict[list1[1]]
                    cleet1 = 'D' + str1
                    worksheet[cleet1] = str1234

            if i == 0:


                cellNo = 'B' + str(count + 1)
                b11 = ws[cellNo].value

                cellNo1 = 'B' + str(count)
                b12 = ws[cellNo1].value
                if b12 == '地点':
                    print(1)
                else:
                    str12 = my_dict[b12] + '->' + my_dict[b11]
                    cleet1 = 'D' + str1
                    worksheet[cleet1] = str12




            beauseful = my_dict3[b2]
            # listb = str(beauseful).split(',')

            if countRemark3 == 1 and num3 > 1:
                cleet5 = 'E' + str1
                worksheet[cleet5] = beauseful
                # if str(lst[1]) == lastMedia:
                #     if countRemark3 < num3 :
                #         cleet5 = 'E' + str1
                #         worksheet[cleet5] = beauseful
                #
                #
                # if str(lst[0]) == firstMedia:
                #     if countRemark3 > 0:
                #         cleet5 = 'E' + str1
                #         worksheet[cleet5] = beauseful
                #
                #
                #
                # if str(lst[0]) not in my_dict1:
                #     if str(lst[0]) not in my_dict2:
                #         cleet5 = 'E' + str1
                #         worksheet[cleet5] = beauseful




            if countRemark3 == 0:
                if lst[0] in my_dict1:
                    airflair = my_dict1[lst[0]]
                    strAddr = str(airflair).split('-')[1]
                    strAddr1 = str(airflair).split('-')[0]
                    englistAddr = my_dict[strAddr]
                    englistAddr1 = my_dict[strAddr1]
                    train = englistAddr1 + '->' + englistAddr
                    flair = 'fly to ' + englistAddr + ' by spain'


                    if countRemark1 == countDirt:
                        print(countRemark1)
                        str14 = str(1 + countNum+num3)
                        cleet2 = 'E' + str14
                        cleet3 = 'D' + str14
                        worksheet[cleet2] = flair
                        worksheet[cleet3] = train
                        countRemark1 = countRemark1 + 1
                    else:

                        cleet2 = 'E' + str1
                        cleet3 = 'D' + str1
                        worksheet[cleet2] = flair
                        worksheet[cleet3] = train
                        countRemark1 = countRemark1 + 1






                if lst[1] in my_dict2:
                    airflair = my_dict2[lst[1]]
                    strAddr = str(airflair).split('-')[1]
                    strAddr1 = str(airflair).split('-')[0]
                    englistAddr = my_dict[strAddr]
                    englistAddr1 = my_dict[strAddr1]
                    train = englistAddr1 + '->' + englistAddr
                    flair = 'Flight to ' + englistAddr + ' by spain'


                    if countRemark1 == countDirt:

                        str14 = str(1 + countNum + num3)
                        cleet2 = 'E' + str14
                        cleet3 = 'D' + str14
                        worksheet[cleet2] = flair
                        worksheet[cleet3] = train
                        countRemark1 = countRemark1 + 1
                    else:
                        cleet2 = 'E' + str1
                        cleet3 = 'D' + str1
                        worksheet[cleet2] = flair
                        worksheet[cleet3] = train
                        countRemark1 = countRemark1 + 1



            countRemark3 = countRemark3 + 1


            countRemark = countRemark + 1








        count = count+1

    workbook.save('finnaltrip.xlsx')






















