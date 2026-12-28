# 基础数据
base_password1 = 'E137419361363'
base_phone1 = '008613865513483'

# 初始化 SQL 语句列表
sql_statements = []

# 生成 SQL 语句
for i in range(30):
    # 计算自增的 password1 和 phone1
    password1 = f"{int(base_password1[1:]) + i:011d}"  # 去掉'E'后自增并补零
    password1 = f"E{password1}"

    phone1_part = int(base_phone1[5:]) + i  # 去掉'0086'后自增
    phone1 = f"0086{phone1_part:08d}"  # 补零到8位

    # 格式化插入语句
    sql = f"""
INSERT INTO ry.auto_book_new (
    country, `type`, center, end_time, start_time, book_datetime, book_statue, book_statue_opear, 
    fill_form, application1, application1_surname, application1_name, birthday1, 
    password1, password_starttime, password_endtime, phone1, sex1, 
    update_by, create_by, create_time, update_time, download, 
    book_info_vip, book_info_normal, office_time, visa_text_status, is_falst
)
VALUES 
(
    '法国', '旅游', '昆明', '2025-09-19', '2025-09-11', NULL, 2, 1, 
    'chen13418886334@163.com', '胡小红', 'HU', 'XIAOHONG', '1967-11-29', 
    '{password1}', '2017-03-27', '2027-03-26', '{phone1}', '女性', 
    '若依科技', 'lin', '2025-03-26 19:42:28', '2025-04-01 17:35:16', '',
    ' [七月. 20][15:30, 16:00]', ' [七月. 26][10:00, 11:30]', '', '旅游看位', 1
);
"""
    sql_statements.append(sql)

# 输出所有 SQL 语句
for sql in sql_statements:
    print(sql)