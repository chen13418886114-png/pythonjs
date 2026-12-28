import openpyxl

# 你的 Excel 文件名
input_excel = '1779323902231账户信息数据.xlsx'
output_sql = 'insert_accounts.sql'

# 基础模板
template = "INSERT INTO account_info(id,county,guangzhou_center,shenzhen_center,shanghai_center,nanjing_center,kunming_center,fuzhou_center,beijing_center,chengdu_center,hangzhou_center,wuhan_center,xian_center,changsha_center,chongqing_center,shenyang_center,jinan_center,ACCOUNT,PASSWORD,mobile_phone,remark,update_time) VALUES (NULL,'意大利',5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,'{account}','{password}','{phone}',NULL,'2026-01-21 14:47:21');\n"

# 1. 加载 Excel 文件 (data_only=True 表示读取公式计算后的最终值)
workbook = openpyxl.load_workbook(input_excel, data_only=True)
sheet = workbook.active  # 获取当前正在活动的表（通常是第一个 Sheet）

# 2. 打开要写入的 SQL 文件
with open(output_sql, mode='w', encoding='utf-8') as outfile:
    # 3. 逐行读取 Excel (min_row=2 表示直接从第 2 行开始读，自动跳过第一行的表头)
    for row in sheet.iter_rows(min_row=2, values_only=True):
        # 注意：如果 Excel 中的列顺序是 邮箱(A列), 密码(B列), 手机(C列)
        account = row[0]
        password = row[1]
        phone = row[2]

        # 容错处理：如果遇到全是空白的空行，直接跳过
        if not account:
            continue

        # 填入数据并写入文件
        sql = template.format(account=account, password=password, phone=phone)
        outfile.write(sql)

print("✅ SQL 语句已成功从 Excel 直接生成并保存到 insert_accounts.sql！")