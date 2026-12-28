from DrissionPage import ChromiumPage
import time
from openpyxl import load_workbook


class checkCodeFr:
    def passCfCode(self, page):

        page.set.window.location(0, 0)
        page.set.window.size(1301, 1030)
        for i in range(10):
            time.sleep(1)
            if page.ele('t:h2@tx():请完成以下操作，验证您是真人。', timeout=2) or page.ele(
                    't:h2@tx():Verify you are human by completing the action below', timeout=2) or page.ele('.h2 spacer-bottom', timeout=2):
                time.sleep(5)
                page.actions.move_to((205, 289), duration=2).click()

                print(f'校验第{i + 1}次')
            else:
                print('校验通过')
                break
        if page.ele('t:h2@tx():请完成以下操作，验证您是真人。', timeout=1) or page.ele(
                't:h2@tx():Verify you are human by completing the action below', timeout=1) or page.ele('.h2 spacer-bottom', timeout=1):
            page.quit()
        page.set.window.max()

    def getUseCount(self, center):
        wg = None
        wl = None
        if center == '深圳':
            wl = load_workbook(filename='listsz.xlsx')
            wg = wl['Sheet1']  # 通过工作表名称选择工作表
        else:
            wl = load_workbook(filename='list.xlsx')
            wg = wl['Sheet1']  # 通过工作表名称选择工作表

        countLine = 1
        for i in range(50):
            lineNum = countLine + 1
            cellE = 'E' + str(lineNum)
            cellA = 'A' + str(lineNum)
            cellB = 'B' + str(lineNum)
            countLine = countLine + 1
            celle = wg[cellE].value

            if celle is not None:
                if celle == '可用':

                    return wg[cellA].value, wg[cellB].value, lineNum

    def getannother(self, center, lineN):

        wg = None
        wl = None
        if center == '深圳':
            wl = load_workbook(filename='listsz.xlsx')
            wg = wl['Sheet1']  # 通过工作表名称选择工作表
        else:
            wl = load_workbook(filename='list.xlsx')
            wg = wl['Sheet1']  # 通过工作表名称选择工作表
        cellE = 'E' + str(lineN)
        wg[cellE] = ''
        if center == '深圳':
            wl.save('listsz.xlsx')

        else:
            wl.save('list.xlsx')


    def saveInfo(self, center, lineN, uname):

        self.getannother(center, lineN)

        wg = None
        wl = None
        if center == '深圳':
            wl = load_workbook(filename='listsz.xlsx')
            wg = wl['Sheet1']  # 通过工作表名称选择工作表
        else:
            wl = load_workbook(filename='list.xlsx')
            wg = wl['Sheet1']  # 通过工作表名称选择工作表


        cellC = 'C' + str(lineN)

        wg[cellC] = uname
        if center == '深圳':
            wl.save('listsz.xlsx')

        else:
            wl.save('list.xlsx')




